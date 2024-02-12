import React, { memo, useCallback, useEffect, useState } from 'react'
import { FilterRowProps, PokerTvVideoListingProps, Video, CategoryItem } from './poker-tv-video-listing.props'
import { styles } from './poker-tv-video-listing.styles'
import {
  CollapsibleText,
  CustomFlatList,
  CustomImage,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  LoadProgress,
  ScreenHeader,
  VideoComponent,
} from '@components'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { TRACK_EVENTS, images, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import { PokerTvCategoryModal } from './components'
import { POKER_TV_TABS, SNACKBAR_STATUS } from '@constants'
import { AppLanguage } from '../../models/app-state'

const FilterRow = (props: FilterRowProps) => {
  const { filterData = [], onFilterPress, subSeriesId } = props
  if (!filterData.length) {
    return <></>
  }
  return (
    <CustomScrollView
      style={styles.FiltersScrollContainer}
      contentContainerStyle={styles.FiltersContentContainer}
      horizontal
      showsHorizontalScrollIndicator={false}
      bounces={false}
    >
      {filterData.map((item) => {
        const isSelected = String(item?.subSeriesId) === String(subSeriesId)
        const onPress = () => {
          onFilterPress(item)
        }
        return (
          <CustomTouchableOpacity
            key={String(item?.subSeriesId)}
            style={isSelected ? styles.SingleFilterSelectedContainer : styles.SingleFilterContainer}
            onPress={onPress}
          >
            <CustomText style={isSelected ? styles.FilterSelected : styles.Filter}>{item?.filterTitle || ''}</CustomText>
          </CustomTouchableOpacity>
        )
      })}
    </CustomScrollView>
  )
}

const RightHeaderComponent = memo(({ appLanguage, onPress }: { onPress: FunctionType, appLanguage: AppLanguage }) => (
  <CustomTouchableOpacity style={styles.TranslateContainer} onPress={onPress}>
    <CustomImage source={images[appLanguage === AppLanguage.ENGLISH ? 'image_translate_english' : 'image_translate_hindi']} style={styles.TranslateIcon} />
  </CustomTouchableOpacity>
))

const CenterHeaderComponent = ({ headerTitle = '', onHeaderTitlePress = null }: {headerTitle: string, onHeaderTitlePress:FunctionType}) => {
  return (
    <CustomTouchableOpacity style={styles.HeaderContainer} onPress={onHeaderTitlePress && onHeaderTitlePress}>
      <CustomText numberOfLines={1} style={styles.HeaderTitle}>{headerTitle}</CustomText>
      <CustomView style={styles.Triangle} />
    </CustomTouchableOpacity>
  )
}

export const PokerTvVideoListing = observer((props: PokerTvVideoListingProps) => {
  const { title = '', subSeriesId = 0, sectionId = 0 } = props.route?.params || {}

  const navigation = useNavigation()
  const store = useStores()
  const { appLanguage } = store?.AppStateStore || {}
  const { fetchSubSeriesData, videoListingData, sectionCategoriesPokerTv, sectionCategoriesLearn, clearVideoListingData, selectedTab, getSelectedSectionData } =
    store?.PokerTvStore || {}

  const { description = '', videos: videoData = [] } = videoListingData || {}
  const [filters, setFilters] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false)
  const [categoryData, setCategoryData] = useState([])
  const [sectionTitle, setSectionTitle] = useState(title)

  const handleFilterPress = (filterItem: CategoryItem) => {
    const currentSeriesItem = {
      sectionId,
      subSeriesId: filterItem.subSeriesId,
      title,
      description,
    }
    navigation.navigate('PokerTvVideoListing', { ...currentSeriesItem })
  }

  const closeModal = () => setIsBottomSheetVisible(false)

  const handleCategoryPress = (categoryItem: CategoryItem) => {

    trackEventCleverTap(TRACK_EVENTS.CATEGORY_SECTION_CLICKED, store.AuthStore, {
      series_name: categoryItem.title,
      screen_name: categoryItem.title,
      subSeriesId: categoryItem.subSeriesId,
    })
    navigation.navigate('PokerTvVideoListing', { ...categoryItem })
    closeModal()
  }

  const renderVideoList = useCallback(({ item }: { item: Video }) => {
    const handleOverlayPress = () => {
      if (store?.isLobbyConnected) {
        const params = {
          video: item,
          sectionTitle: title,
          sectionId,
          subSeriesId
        }
        navigation.navigate('PokerTvVideoDetails', params)
      } else {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: `pokerTv.errorNetworkPlayingVideoRedirect`
        })
      }

    }

    return (
      <CustomView style={styles.ItemContainer}>
        <VideoComponent
          showOverlay
          type="videos-vertical-list"
          overlay={{
            thumbnail: { uri: item?.thumbnailUrl },
            title: item.title,
            duration: item.videoDuration,
            showPlayIcon: true,
            showProgress: true,
            progress: item.percentageCompleted,
            onOverlayPress: handleOverlayPress,
          }}
        />
      </CustomView>
    )
  }, [subSeriesId])

  const onTranslatePress = async () => {
    const eventParams = {
      lang: appLanguage,
      series_name: title,
      screen_name: title,
      subseries_title: ''
    }
    const selectedSubSeries = filters.find((item) => item?.subSeriesId === subSeriesId)
    if (selectedSubSeries && selectedSubSeries?.filterTitle) {
      eventParams.subseries_title = selectedSubSeries.filterTitle
    }
    trackEventCleverTap(TRACK_EVENTS.LANG_CHANGED_POKER_TV, store.AuthStore, eventParams)
    await store.PokerTvStore.fetchPokerTvHomeData('', appLanguage === AppLanguage.ENGLISH ? AppLanguage.HINDI : AppLanguage.ENGLISH)
    store.AppStateStore.toggleAppLanguage()
  }

  const getVideoListingData = async () => {
    setIsLoading(true)
    const titleInSectionCategory = getSelectedSectionData(selectedTab, sectionId)?.title
    titleInSectionCategory && setSectionTitle(titleInSectionCategory)
    await fetchSubSeriesData(subSeriesId, 'sub_series', store.AppStateStore.appLanguage, selectedTab)
    setIsLoading(false)
  }

  useFocusEffect(useCallback(() => {
    getVideoListingData()
    return () => {
      clearVideoListingData()
    }
  }, [subSeriesId, appLanguage]))

  useEffect(() => {

    const sectionData = getSelectedSectionData(selectedTab, sectionId)
    const subSeriesCategories = sectionData?.subSeriesCategories

    if (subSeriesCategories && subSeriesCategories.length) {
      const filterData = subSeriesCategories.map((item) => {
        return {
          sectionId,
          subSeriesId: item.id,
          title,
          description: item.description,
          filterTitle: item.title,
        }
      })
      setFilters(filterData)
    }
  }, [subSeriesId, selectedTab])

  const onScreenHeaderPress = useCallback(() => {
    const categoryData = []
    const sectionCategories = selectedTab === POKER_TV_TABS.pokerTv.name ? sectionCategoriesPokerTv : sectionCategoriesLearn
    sectionCategories.forEach((value, key) => {
      categoryData.push({
        sectionId: key,
        subSeriesId: value.subSeriesCategories[0].id,
        title: value.title,
        description: value.subSeriesCategories[0].description,
      })
    })
    if (categoryData.length) {
      setCategoryData(categoryData)
      setIsBottomSheetVisible(true)
    }
  }, [selectedTab, appLanguage])

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader
        showTitleDropDown
        centerComponent={<CenterHeaderComponent headerTitle={sectionTitle} onHeaderTitlePress={onScreenHeaderPress} />}
        containerStyle={styles.HeaderContainerStyle}
        isModal={false}
        rightComponent={ selectedTab === POKER_TV_TABS.learn.name ? <RightHeaderComponent appLanguage={appLanguage} onPress={onTranslatePress} /> : <></>}
      />
      <CustomView style={styles.Container}>
        <CustomView style={styles.Line} />
        {isLoading ? (
          <CustomView style={styles.Loader}>
            <LoadProgress visible={true} />
          </CustomView>
        ) : (
          <CustomView style={styles.Container}>
            { filters.length > 1 ? (
              <CustomView>
                <FilterRow filterData={filters} onFilterPress={handleFilterPress} subSeriesId={subSeriesId} />
              </CustomView>
            ) : (
              <></>
            )}

            {description ? (
              <CustomView style={styles.DescriptionContainer}>
                <CollapsibleText
                  numberOfLines={3}
                  expandButtonText={'Read More'}
                  collapseButtonText={'Read Less'}
                  textStyle={styles.DescriptionStyle}
                  text={description}
                  collapseButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
                  expandButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
                />
              </CustomView>
            ) : (
              <></>
            )}

            <CustomFlatList data={videoData} renderItem={renderVideoList} contentContainerStyle={styles.ListContentContainer} style={styles.VideoList} showsVerticalScrollIndicator={false} />
          </CustomView>
        )}
      </CustomView>
      <PokerTvCategoryModal
        categoryData={categoryData}
        closeModal={closeModal}
        isVisible={isBottomSheetVisible}
        onItemPress={handleCategoryPress}
      />
    </CustomView>
  )
})
