import React, { useCallback, useRef, useState } from 'react'
import { CustomView } from '@components'
import { PokerTvListHeader } from '../poker-tv-list-header/poker-tv-list-header'
import { styles } from '../../poker-tv-home.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { HEADER_HEIGHT } from '@constants'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { useFocusEffect } from '@react-navigation/native'
import { FlatList, RefreshControl } from 'react-native'
import { colors } from '@theme'
import * as Loader from '../loader/loader'
import { POKER_TV_SECTIONS, POKER_TV_TABS, SECTION_LAYOUT_TYPE } from '@constants'
import { PokerTvEmptyListComponent } from '../poker-tv-empty-list-component'
import { PokerTvFloaterButton } from '../poker-tv-floater-button'
import { PokerTvLearnWidget } from '../poker-tv-learn-widget'
import { PokerTvPlayers } from '../poker-tv-players-section'
import { PokerTvMediaGridList } from '../pokert-tv-media-list-grid'
import { PokerTvMediaVerticalList } from '../pokert-tv-media-list-vertical'
import { PokerTvMediaHorizontalListTag } from '../poker-tv-media-list-horizontal-tag'
import { PokerTvMediaHorizontalList } from '../poker-tv-media-list-horizontal'
import { DiscoverByTag } from '../discover-by-tag'
import { VideoBanner } from '../video-banner'
import { MidBanner } from '../mid-video-banner'
import { ComingSoon } from '../coming-soon'
import { PokerTvFeaturedCategory } from '../poker-tv-featured-category/poker-tv-featured-category'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { PokerTvSeriesGroupCarousal } from './../../../poker-tv-series-group/components/poker-tv-series-group-carousal'
export interface PokerTvMainInterface {
  route: {
    params: {
      getHomeScreenData: FunctionType
    }
  }
}

export const PokerTvMain: React.FC<PokerTvMainInterface> = observer((props) => {

  const { getHomeScreenData } = props.route.params
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isTopBannerVisible, setIsTopBannerVisible] = useState(false)
  const [isMidVideoBannerVisible, setIsMidVideoBannerVisible] = useState(false)

  const store = useStores()
  const sectionData = store.AppStaticConfigStore.pokerTvConfig?.pokerTvHomeConfig?.sections || []
  const sortedSectionData = ([...sectionData])?.sort((a: ObjectType, b: ObjectType) => (a?.order as number - (b?.order as number)))
  const { pokerTvSectionData } = store.PokerTvStore
  const tabBarHeight = useBottomTabBarHeight()
  const PaddingBottomStyle = {
    paddingBottom: tabBarHeight + 84 // (40 for floater button+ 16 for margin+ 28 for nps)
  }
  const keyExtractor = (item: ObjectType): string => `poker-tv-item-${item?.sectionKey}-${item?.sectionTitle}`

  const viewabilityConfig = {
    viewAreaCoveragePercentThreshold: 50
  }

  // Track visibility changes of items in FlatList
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    setIsTopBannerVisible(([...viewableItems]).some(item => item.item.sectionLayoutType === SECTION_LAYOUT_TYPE.TOP_BANNER))
    setIsMidVideoBannerVisible(([...viewableItems]).some(item => item.item.sectionLayoutType === SECTION_LAYOUT_TYPE.MID_VIDEO_BANNER))
  })

  const renderItem = useCallback(
    ({ item, index }) => {
      /** currentSection, config's item.sectionKey === apiData's section id
       *  only addition of series is flexible.
       */

      const currentSection = pokerTvSectionData.find((section: ObjectType) => section?.id === item?.sectionKey)
      const data = currentSection?.data

      const configData = item?.data
      const execpetions = item?.sectionKey !== 'learnWidget' && item?.sectionKey !== 'midVideoBanner'
      if (!data && execpetions) {
        return null
      }
      const sectionLayoutType: SECTION_LAYOUT_TYPE = item?.sectionLayoutType
      switch (sectionLayoutType) {
        case SECTION_LAYOUT_TYPE.TOP_BANNER:
          return <TopBanners video={data?.video} bannerImages={data?.banners} isTopBannerVisible={isTopBannerVisible} />
        case SECTION_LAYOUT_TYPE.CATEGORY:
          return (
            <PokerTvFeaturedCategory
              screenName='PokerTvMain'
              tab={POKER_TV_SECTIONS.pokerTv}
              category={data?.categoryData}
              title={item.sectionTitle}
              configData={configData}
            />
          )
        case SECTION_LAYOUT_TYPE.MID_VIDEO_BANNER:
          return (
            <MidBanner
              source='PokerTvMain'
              testID={'poker-tv-mid-video-banner'}
              backgroundImage={item.data?.backgroundImage}
              description={item.sectionDesc}
              title={item.sectionTitle}
              params={item.data?.params}
              video={item.data?.video}
              isMidVideoBannerVisible={isMidVideoBannerVisible}
            />
          )
        case SECTION_LAYOUT_TYPE.LEARN_WIDGET:
          return <PokerTvLearnWidget />
        case SECTION_LAYOUT_TYPE.PLAYERS_TAGS:
          return (
            <PokerTvPlayers
              testID={'poker-tv-home-section-players'}
              playersData={data?.playersData}
              title={item?.sectionTitle}
              screenName={'PokerTvMain'}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_HORIZONTAL_TAG:
          return (
            <PokerTvMediaHorizontalListTag
              testID={'poker-tv-home-section-highlighted-tag'}
              screenName='PokerTvMain'
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.TAGS:
          return (
            <DiscoverByTag
              testID={`poker-tv-home-section-${configData?.testID}`}
              tags={data?.tagsData}
              configData={configData}
              sectionTitle={item?.sectionTitle}
              screenName='PokerTvMain'
            />
          )
        case SECTION_LAYOUT_TYPE.SHORTS_HORIZONTAL:
          return (
            <PokerTvMediaHorizontalList
              screenName='PokerTvMain'
              testID={`poker-tv-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_HORIZONTAL:
          return (
            <PokerTvMediaHorizontalList
              screenName='PokerTvMain'
              testID={`poker-tv-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_GRID:
          return (
            <PokerTvMediaGridList
              screenName='PokerTvMain'
              testID={`poker-tv-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_VERTICAL:
          return (
            <PokerTvMediaVerticalList
              screenName='PokerTvMain'
              testID={`poker-tv-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )

        case SECTION_LAYOUT_TYPE.VIDEO_HORIZONTAL_CAROUSEL:
          return (
            <ComingSoon
              screenName='PokerTvMain'
              testID={`poker-tv-home-section-${configData?.testID}`}
              tab={POKER_TV_TABS.pokerTv.name}
              series={data}
              configData={configData}
              title={item.sectionTitle}
            />
          )
        default:
          return null
      }
    },
    [pokerTvSectionData, isMidVideoBannerVisible, isTopBannerVisible ]
  )

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await getHomeScreenData(POKER_TV_SECTIONS.pokerTv)
    setRefreshing(false)
  }).current

  const tabFocusedToPokerTv = (): void => {
    trackEventCleverTap(TRACK_EVENTS.TAB_CHANGED, store.AuthStore, {
      tab_name: POKER_TV_TABS.pokerTv.name
    })
    store.PokerTvStore.setSelectedTab(POKER_TV_TABS.pokerTv.name)
  }

  useFocusEffect(
    useCallback(() => {
      (async () => {
        !isInitialDataFetched.current && setLoading(true)
        await getHomeScreenData(POKER_TV_SECTIONS.pokerTv)
        store?.PokerTvStore?.fetchFloaterButtonData(POKER_TV_SECTIONS.pokerTv, store?.AppStateStore?.appLanguage)
        isInitialDataFetched.current = true
        setLoading(false)
        if (store?.PokerTvStore?.pokerTvSectionData?.length > 0){
          store?.PokerTvStore?.setShowFloaterButton(true)
        }
      })()
      tabFocusedToPokerTv()
      return () => {
        !store?.PokerTvStore?.pokerTvSectionData?.length && store?.PokerTvStore?.setShowFloaterButton(false)
      }
    }, [])
  )

  return (
    <>
      {!isLoading
        ? (
          <CustomView style={styles.FlatList}>
            <FlatList
              refreshControl={
                <RefreshControl
                  refreshing={isRefreshing}
                  onRefresh={onRefresh}
                  progressViewOffset={HEADER_HEIGHT}
                  tintColor={colors.palette.white}
                />
              }
              data = {sortedSectionData || []}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              style={styles.FlatList}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <PokerTvEmptyListComponent
                  errorInfo={translate('pokerTv.noContentAvailable')}
                  lottieSource={images.image_poker_tv_no_content}
                />
              }
              onViewableItemsChanged={onViewableItemsChanged.current}
              viewabilityConfig={viewabilityConfig}
              contentContainerStyle={PaddingBottomStyle}
              ListHeaderComponent={<PokerTvListHeader testID1={'poker_tv_header_bottom_1'} testID2={'poker_tv_header_bottom_2'} />}
            />
            <PokerTvFloaterButton />
          </CustomView>
        )
        : (
          <Loader.LoaderMain />
        )}
    </>
  )
})

const TopBanners: React.FC<{ video: ObjectType; bannerImages: ObjectType[]; isTopBannerVisible: boolean }> = (props) => {
  if (props.video) {
    const { thumbnailUri, videoUri } = props.video || { thumbnailUri: '', videoUri: '' }
    return <VideoBanner logParams={{ source: 'PokerTvMain' }} thumbnailUri={thumbnailUri as string} videoUri={videoUri as string} isTopBannerVisible={props.isTopBannerVisible} tab={POKER_TV_SECTIONS.pokerTv}/>
  }
  if (props.bannerImages) {
    return <PokerTvSeriesGroupCarousal tab={POKER_TV_TABS.pokerTv.name} banners={props?.bannerImages} isFromPokerHome={true} />
  }
  return null
}
