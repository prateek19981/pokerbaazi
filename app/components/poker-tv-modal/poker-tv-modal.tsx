import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { CustomFlatList, CustomImage, CustomLinearGradient, CustomTouchableOpacity, CustomView, CustomFastText } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useRef } from 'react'
import { styles } from './poker-tv-modal.styles'
import { ScrollView } from 'react-native-gesture-handler'
import { colors } from '@theme'
import { POKER_TV_SERIES_NAVIGATION_TYPE } from '@constants'
import { translate } from '@translate'
import { getImage } from '@assets'

export const PokerTvModal = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const scrollRef = useRef<ScrollView>(null)
  const isVisible = store?.PokerTvStore.pokerTvModalVisibility
  const selectedTab = store.PokerTvStore.selectedTab

  const { buttonData } = store.PokerTvStore
  const seriesList = store.PokerTvStore?.buttonList ?? buttonData?.series ?? []
  const tagsList = (buttonData?.tags ?? []).slice(0, 8)
  const playersList = buttonData?.players ?? []
  const categoryList = buttonData?.categories ?? []
  const highlightedSeries =  buttonData?.highlightedSeries

  const hideModal = () => {
    try {
      store?.PokerTvStore.setModalVisibility(false)
      scrollRef.current?.scrollTo({
        y: 0,
        animated: true
      })
    } catch (error) {
      Logger.log('error in hiding modal', error)
    }
  }

  const navigateToVideoListing = (button: any) => {
    hideModal()
    const params: ObjectType = {
      navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SERIES,
      seriesId: button?.id,
      seriesTitle: button?.title,
      tab: button?.tab || 'VideosSeries'
    }
    if (button?.subSeriesId) {
      params.subSeriesId = button?.subSeriesId
    }
    navigation.navigate('PokerTvSeriesDetails', params)
  }

  const onViewAllPress = (): void => {
    hideModal()
    navigation.navigate('PokerTvCategories',
      {
        categories: categoryList,
        from: selectedTab,
        title: 'Featured Categories'
      }
    )
  }
  const CategoryItem = ({ index, category }) => {
    const navigation = useNavigation()

    const onCategoryPress = (id: number, title: string): void => {
      hideModal()
      logEvent(title, 'category')
      navigation.navigate('PokerTvSeriesGroup', {
        groupId: id,
        title: title,
        groupType: 'category',
        from: selectedTab
      })
    }
    return (
      <CustomLinearGradient
        colors={[colors.palette.greyBorderE6, colors.palette.pinkF9E, colors.palette.greyBorderE6]}
        style={styles.GradientStyle}
      >
        <CustomTouchableOpacity activeOpacity={0.95} style={styles.FeaturedCategory} onPress={() => onCategoryPress(category[index].id, category[index]?.title)}>
          <CustomView style={styles.CategoryImageContainer}>
            <CustomImage source={{ uri: category[index]?.thumbnailUrl }} resizeMode="contain" style={styles.ThumbnailStyle} />
          </CustomView>
          <CustomFastText style={styles.IndexStyle}>{index + 1}</CustomFastText>
        </CustomTouchableOpacity>
      </CustomLinearGradient>
    )
  }
  const CategoryRow = ({ item, category, index }) => (
    <CustomView key={item.title} style={styles.RowContainer}>
      <CategoryItem category={category} index={index} />
      {
        index + 1 < category.length && category[index + 1]
          ? <CategoryItem category={category} index={index + 1} />
          : <CustomView style={[styles.FeaturedCategory, styles.TransparentFeaturedCategory]} />
      }
    </CustomView>
  )

  const logEvent = (title: string, groupType: 'category'| 'player' | 'tag' ): void => {
    // handle the source if this component gets used in another screen.
    switch (groupType){
      case 'player':
        trackEventCleverTap(TRACK_EVENTS.PLAYER_CLICKED, store.AuthStore, {
          source: 'PokerTvMain',
          player_name: title
        })
        break
      case 'category':
        trackEventCleverTap(TRACK_EVENTS.CATEGORY_CLICKED, store.AuthStore, {
          source: 'PokerTvMain',
          category_name: title
        })
        break
      case 'tag':
        trackEventCleverTap(TRACK_EVENTS.TAG_CLICKED, store.AuthStore, {
          source: 'PokerTvMain',
          tag_name: title
        })
        break
      default: return
    }
  }

  const onSeriesGroupPress = (id: number, title: string, groupType: 'category'| 'player' | 'tag' ): void => {
    logEvent(title, groupType)
    hideModal()
    navigation.navigate('PokerTvSeriesGroup', {
      groupId: id,
      title,
      groupType,
      from: selectedTab
    })
  }

  return (
    <SwipeModal
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      isVisible={isVisible}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animationOffset={-350}
    >
      <CustomView style={styles.ModalViewContainer}>
        <CustomView style={styles.Nudge}/>
        <ScrollView
          style={styles.ScrollContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.ScrollContentContainer}
          ref = {scrollRef}
        >
          {( seriesList.length > 0 &&
          <CustomView style={styles.SectionContainer}>
            <CustomFlatList
              data={seriesList?.slice(0, 6) || []}
              numColumns={2}
              scrollEnabled={false}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.ContentContainerStyle}
              columnWrapperStyle={styles.ColumnWrapperStyle}
              renderItem={({ item }) => (
                <CustomTouchableOpacity
                  // key={index}
                  style={styles.ExpandableButtonStyle}
                  onPress={() => navigateToVideoListing(item)}
                >
                  {highlightedSeries === item?.id &&  <CustomImage source={getImage('poker_tv_red_dot')} style={styles.RedDotIcon} />}
                  <CustomView style={styles.IconStyle}>
                    <CustomImage style={styles.IconImage} source={{ uri: item?.thumbnailUrl }} resizeMode="contain" />
                  </CustomView>
                  <CustomView style={styles.TextContainer}>
                    <CustomFastText numberOfLines={1} style={styles.ButtonTextStyle}>
                      {item?.title}
                    </CustomFastText>
                  </CustomView>
                </CustomTouchableOpacity>
              )}
            />
          </CustomView>
          )}

          {playersList.length > 0 && (
            <>
              <CustomView style={styles.TitleContainer}>
                <CustomFastText style={styles.SectionTitle}>{translate('pokerTv.discoverByPlayers')}</CustomFastText>
              </CustomView>
              <CustomView style={styles.SectionContainer}>
                <CustomFlatList
                  data={playersList}
                  numColumns={2}
                  scrollEnabled={false}
                  keyExtractor={(item, index) => index.toString()}
                  contentContainerStyle={styles.ContentContainerStyle}
                  columnWrapperStyle={styles.ColumnWrapperStyle}
                  renderItem={({ item }) => (
                    <CustomTouchableOpacity
                      style={styles.ExpandableButtonStyle}
                      onPress={() => onSeriesGroupPress(item?.id, item?.name, 'player')}
                    >
                      <CustomView style={styles.PlayerIconStyle}>
                        <CustomImage style={styles.PlayerIconImage} source={{ uri: item?.thumbnailUrl }} resizeMode="contain" />
                      </CustomView>
                      <CustomView style={styles.TextContainer}>
                        <CustomFastText numberOfLines={2} style={styles.ButtonTextStyle}>
                          {item?.name}
                        </CustomFastText>
                      </CustomView>
                    </CustomTouchableOpacity>
                  )}
                />
              </CustomView>
            </>
          )}

          {tagsList.length > 0 && (
            <>
              <CustomView style={styles.TitleContainer}>
                <CustomFastText style={styles.SectionTitle}>{translate('pokerTv.discoverByTags')}</CustomFastText>
              </CustomView>
              <CustomView style={styles.TagSection}>
                {tagsList.map((item, index) => (
                  <CustomTouchableOpacity
                    key={`${item?.name}-${index}`}
                    style={styles.TagButtonStyle}
                    onPress={() => onSeriesGroupPress(item?.id, item?.name, 'tag')}
                  >
                    {item?.thumbnailUrl && (
                      <CustomView style={styles.TagIconStyle}>
                        <CustomImage style={styles.IconImage} source={{ uri: item?.thumbnailUrl }} resizeMode="contain" />
                      </CustomView>
                    )}
                    <CustomView style={styles.TagsTextContainer}>
                      <CustomFastText numberOfLines={1} style={styles.ButtonTextStyle}>
                        {item?.name}
                      </CustomFastText>
                    </CustomView>
                  </CustomTouchableOpacity>
                ))}
              </CustomView>
            </>
          )}

          {categoryList.length > 0 && (
            <>
              <CustomView style={styles.TitleContainer}>
                <CustomFastText style={styles.SectionTitle}>{translate('pokerTv.featuredCategories')}</CustomFastText>
              </CustomView>

              <CustomView style={styles.GridContainer}>
                <CustomView style={styles.CategoryContainer}>
                  {categoryList.map((item, index) => index % 2 === 0 && (<CategoryRow
                    key={`${item?.name}-${index}`}
                    item={item} index={index} category={categoryList}/>))}
                </CustomView>

                <CustomTouchableOpacity style={styles.ViewAll} onPress={onViewAllPress}>
                  <CustomFastText style={styles.ViewAllText}>{translate('pokerTv.viewAll')}</CustomFastText>
                </CustomTouchableOpacity>
              </CustomView>
            </>
          )}
        </ScrollView>
      </CustomView>
    </SwipeModal>
  )
})
