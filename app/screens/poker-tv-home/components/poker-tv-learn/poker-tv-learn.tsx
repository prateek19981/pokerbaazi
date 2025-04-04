import React, { memo, useCallback, useRef, useState } from 'react'
import { CustomFastText, CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from '../../poker-tv-home.styles'
import { useStores } from '@models'
import { HEADER_HEIGHT } from '@constants'
import { observer } from 'mobx-react-lite'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { AppLanguage } from '../../../../models/app-state'
import { POKER_TV_SECTIONS, POKER_TV_TABS, SECTION_LAYOUT_TYPE } from '@constants'
import { useFocusEffect } from '@react-navigation/native'
import { RefreshControl, FlatList } from 'react-native'
import { colors } from '@theme'
import * as Loader from '../loader/loader'
import { PokerTvEmptyListComponent } from '../poker-tv-empty-list-component'
import { VideoBanner } from '../video-banner'
import { DiscoverByTag } from '../discover-by-tag'
import { MidBanner } from '../mid-video-banner'
import { PokerTvLearnCategory } from '../poker-tv-learn-category'
import { PokerTvMediaGridList } from '../pokert-tv-media-list-grid'
import { PokerTvMediaHorizontalList } from '../poker-tv-media-list-horizontal'
import { PokerTvMediaVerticalList } from '../pokert-tv-media-list-vertical'
import { PokerTvListHeader } from '../poker-tv-list-header/poker-tv-list-header'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { PokerTvSeriesGroupCarousal } from './../../../poker-tv-series-group/components/poker-tv-series-group-carousal'

const TranslateButton = memo(({ appLanguage, onPress }: { onPress: FunctionType; appLanguage: AppLanguage }) => {
  const tabBarHeight = useBottomTabBarHeight()
  const bottomSpace = { bottom: tabBarHeight + 24 }
  return (
    <CustomTouchableOpacity testID={'learn-translate-button'} style={[styles.TranslateButtonContainer, bottomSpace]} onPress={onPress}>
      <CustomFastText style={styles.TranslateText}>
        {translate(appLanguage === AppLanguage.ENGLISH ? 'pokerTv.translateToHindi' : 'pokerTv.translateToEnglish')}
      </CustomFastText>
      <CustomImage
        source={images[appLanguage === AppLanguage.ENGLISH ? 'image_translate_english' : 'image_translate_hindi']}
        height={20}
        width={20}
      />
    </CustomTouchableOpacity>
  )})

export interface PokerTvLearnInterface {
  route: {
    params: {
      getHomeScreenData: FunctionType
    }
  }
}

export const PokerTvLearn: React.FC<PokerTvLearnInterface> = observer((props) => {
  const keyExtractor = (item: ObjectType): string => `poker-tv-learn-item-${item?.sectionKey}-${item?.sectionTitle}`
  const store = useStores()
  const sectionData = store.AppStaticConfigStore.pokerTvConfig?.learnHomeConfig?.sections || []
  const sortedSectionData = ([...sectionData])?.sort((a: ObjectType, b: ObjectType) => (a?.order as number - (b?.order as number)))
  const { learnSectionData } = store.PokerTvStore
  const { appLanguage } = store.AppStateStore

  const { getHomeScreenData } = props.route.params
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isTopBannerVisible, setIsTopBannerVisible] = useState(false)
  const [isMidVideoBannerVisible, setIsMidVideoBannerVisible] = useState(false)
  const tabBarHeight = useBottomTabBarHeight()
  const PaddingBottomStyle = {
    paddingBottom: tabBarHeight + 44  //  (16 for margin + 28 for nps)
  }
  const viewabilityConfig = {
    viewAreaCoveragePercentThreshold: 50
  }

  // Track visibility changes of items in FlatList
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    setIsTopBannerVisible(([...viewableItems]).some(item => item.item.sectionLayoutType === SECTION_LAYOUT_TYPE.TOP_BANNER))
    setIsMidVideoBannerVisible(([...viewableItems]).some(item => item.item.sectionLayoutType === SECTION_LAYOUT_TYPE.MID_VIDEO_BANNER))
  })

  const onPressTranslate = () => {
    trackEventCleverTap(TRACK_EVENTS.LANG_CHANGED_POKER_TV, store.AuthStore, {
      lang: appLanguage,
      screen_name: POKER_TV_SECTIONS.learn
    })
    store.AppStateStore.toggleAppLanguage()
  }

  const renderItem = useCallback(
    ({ item, index }) => {
      /** currentSection, config's item.sectionKey === apiData's section id
       *  only additional of series is flexible.
       */

      const currentSection = learnSectionData.find((section: ObjectType) => section?.id === item?.sectionKey)
      const data = currentSection?.data
      const configData = item?.data
      const execpetions = item?.sectionKey !== 'midVideoBanner'
      if (!data && execpetions) {
        return null
      }
      const sectionLayoutType: SECTION_LAYOUT_TYPE = item?.sectionLayoutType
      // upto this point we have data to map upon
      switch (sectionLayoutType) {
        case SECTION_LAYOUT_TYPE.TOP_BANNER:
          return <TopBanners video={data?.video} bannerImages={data?.banners} isTopBannerVisible={isTopBannerVisible} />
        case SECTION_LAYOUT_TYPE.CATEGORY:
          return (
            <PokerTvLearnCategory
              screenName='Learn'
              tab={POKER_TV_SECTIONS.learn}
              category={data?.categoryData}
              title={item.sectionTitle}
              configData={configData}
            />
          )
        case SECTION_LAYOUT_TYPE.MID_VIDEO_BANNER:
          return (
            <MidBanner
              testID={'learn-mid-video-banner'}
              source='Learn'
              backgroundImage={item.data?.backgroundImage}
              description={item.sectionDesc}
              title={item.sectionTitle}
              params={item.data?.params}
              video={item.data?.video}
              isMidVideoBannerVisible={isMidVideoBannerVisible}
            />
          )
        case SECTION_LAYOUT_TYPE.SHORTS_HORIZONTAL:
          return (
            <PokerTvMediaHorizontalList
              screenName='Learn'
              testID={`learn-home-section-${configData?.testID}`}
              tab={POKER_TV_TABS.learn.name}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_HORIZONTAL:
          return (
            <PokerTvMediaHorizontalList
              screenName='Learn'
              testID={`learn-home-section-${configData?.testID}`}
              tab={POKER_TV_TABS.learn.name}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_GRID:
          return (
            <PokerTvMediaGridList
              screenName='Learn'
              testID={`learn-home-section-${configData?.testID}`}
              tab={POKER_TV_TABS.pokerTv.name}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_VERTICAL:
          return (
            <PokerTvMediaVerticalList
              screenName='Learn'
              testID={`learn-home-section-${configData?.testID}`}
              tab={POKER_TV_TABS.pokerTv.name}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.TAGS:
          return (
            <DiscoverByTag
              testID={`learn-home-section-${configData?.testID}`}
              tags={data?.tagsData}
              configData={configData}
              sectionTitle={item?.sectionTitle}
              screenName='Learn'
            />
          )
        default:
          return null
      }
    },
    [learnSectionData, isMidVideoBannerVisible, isTopBannerVisible ]
  )

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    getHomeScreenData(POKER_TV_SECTIONS.learn)
    setRefreshing(false)
  }).current

  const tabFocusedToLearn = () => {
    trackEventCleverTap(TRACK_EVENTS.TAB_CHANGED, store.AuthStore, {
      tab_name: POKER_TV_TABS.learn.name,
    })
    store.PokerTvStore.setSelectedTab(POKER_TV_TABS.learn.name)
  }

  useFocusEffect(
    useCallback(() => {
      (async () => {
        !isInitialDataFetched.current && setLoading(true)
        await getHomeScreenData(POKER_TV_SECTIONS.learn)
        isInitialDataFetched.current = true
        setLoading(false)
      })()
      tabFocusedToLearn()
    }, [store.AppStateStore.appLanguage])
  )

  return (
    <>
      {!isLoading
        ? (
          <>
            <FlatList
              refreshControl={
                <RefreshControl
                  refreshing={isRefreshing}
                  onRefresh={onRefresh}
                  progressViewOffset={HEADER_HEIGHT}
                  tintColor={colors.palette.white}
                />
              }
              data={sortedSectionData || []}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              style={styles.FlatList}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={PaddingBottomStyle}
              ListEmptyComponent={
                <PokerTvEmptyListComponent
                  errorInfo={translate('pokerTv.noContentAvailable')}
                  lottieSource={images.image_poker_tv_no_content}
                />
              }
              ListHeaderComponent={<PokerTvListHeader testID1={'learn_header_bottom_1'} testID2={'learn_header_bottom_2'} />}
              onViewableItemsChanged={onViewableItemsChanged.current}
              viewabilityConfig={viewabilityConfig}
            />
          </>
        )
        : (
          <Loader.LoaderMain />
        )}
      {learnSectionData?.length && !isLoading ? <TranslateButton appLanguage={appLanguage} onPress={onPressTranslate} /> : <></>}
    </>
  )
})

const TopBanners: React.FC<{ video: ObjectType; bannerImages: ObjectType[]; isTopBannerVisible: boolean }> = (props) => {
  if (props.video) {
    const { thumbnailUri, videoUri } = props.video || { thumbnailUri: '', videoUri: '' }
    return <VideoBanner logParams={{ source: 'Learn' }} tab={POKER_TV_SECTIONS.learn} thumbnailUri={thumbnailUri as string} videoUri={videoUri as string} isTopBannerVisible={props.isTopBannerVisible}/>
  }
  if (props.bannerImages) {
    return <PokerTvSeriesGroupCarousal tab={POKER_TV_TABS.pokerTv.name} banners={props?.bannerImages} isFromPokerHome={true} />
  }
  return null
}
