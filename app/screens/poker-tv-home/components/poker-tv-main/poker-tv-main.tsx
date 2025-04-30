import React, { useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, RefreshControl } from 'react-native'
import { AppFeedbackModal, CustomView, PokerTvNetworkError } from '@components'
import { useStores } from '@models'
import { HEADER_HEIGHT, POKER_TV_TAB_NAME } from '@constants'
import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import { useFocusEffect } from '@react-navigation/native'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { POKER_TV_SECTIONS, POKER_TV_TABS, SECTION_LAYOUT_TYPE } from '@constants'

import { PokerTvListHeader } from '../poker-tv-list-header'
import { styles } from '../../poker-tv-home.styles'
import { LoaderMain } from '../loader'
import {
  PokerTvFloaterButton,
  PokerTvLearnWidget,
  PokerTvPlayers,
  PokerTvMediaGridList,
  PokerTvMediaVerticalList,
  PokerTvMediaHorizontalListTag,
  PokerTvMediaHorizontalList,
  DiscoverByTag,
  TopBanners,
  MidBanner,
  PokerTVMediaListCarousel,
  PokerTvFeaturedCategory,
  PokerTvError
} from '../../components'
import { Portal } from '@gorhom/portal'
import { translate } from '@translate'

export const PokerTvMain: React.FC = observer(() => {
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [hasLowRating, setHasLowRating] = useState(false)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isTopBannerVisible, setIsTopBannerVisible] = useState(false)
  const [isMidVideoBannerVisible, setIsMidVideoBannerVisible] = useState(false)

  const store = useStores()
  const configData = store.PokerTvStore.pokerTvHomeConfig || []
  const sortedConfigData = [...configData]?.sort((a: ObjectType, b: ObjectType) => (a?.order as number) - (b?.order as number))
  const { pokerTvSectionData } = store.PokerTvStore
  const feedbackData = store.AppStaticConfigStore.pokerTvFeedbackConfig?.pokerTv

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
    setIsTopBannerVisible([...viewableItems].some((item) => item.item.sectionLayoutType === SECTION_LAYOUT_TYPE.TOP_BANNER))
    setIsMidVideoBannerVisible([...viewableItems].some((item) => item.item.sectionLayoutType === SECTION_LAYOUT_TYPE.MID_VIDEO_BANNER))
  })

  const renderItem = useCallback(
    ({ item }) => {
      /** currentSection, config's item.sectionKey === apiData's section id
       *  only addition of series is flexible.
       */

      const currentSection = pokerTvSectionData?.find((section: ObjectType) => section?.id === item?.sectionKey)
      const data = currentSection?.data

      const configData = item?.data
      const execpetions = item?.sectionKey !== 'learnWidget' && item?.sectionKey !== 'midVideoBanner'
      if (!data && execpetions) {
        return null
      }
      const sectionLayoutType: SECTION_LAYOUT_TYPE = item?.sectionLayoutType
      switch (sectionLayoutType) {
        case SECTION_LAYOUT_TYPE.TOP_BANNER:
          return (
            <TopBanners
              logParams={{ source: 'PokerTvMain' }}
              video={data?.video}
              bannerImages={data?.banners}
              isTopBannerVisible={isTopBannerVisible}
            />
          )
        case SECTION_LAYOUT_TYPE.CATEGORY:
          return (
            <PokerTvFeaturedCategory
              screenName="PokerTvMain"
              tab={POKER_TV_SECTIONS.pokerTv}
              category={data?.categoryData}
              title={item.sectionTitle}
              configData={configData}
            />
          )
        case SECTION_LAYOUT_TYPE.MID_VIDEO_BANNER:
          return (
            <MidBanner
              source="PokerTvMain"
              testID={'poker-tv-mid-video-banner'}
              backgroundImage={item.data?.backgroundImage}
              description={item.sectionDesc}
              title={item.sectionTitle}
              params={item.data?.params}
              video={item.data?.video}
              isMidVideoBannerVisible={isMidVideoBannerVisible}
              isYtVideo={item.data?.isYtVideo}
              ytVideo={item.data?.ytVideo}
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
              count={configData?.count}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_HORIZONTAL_TAG:
          return (
            <PokerTvMediaHorizontalListTag
              testID={'poker-tv-home-section-highlighted-tag'}
              screenName="PokerTvMain"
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
              screenName="PokerTvMain"
            />
          )
        case SECTION_LAYOUT_TYPE.SHORTS_HORIZONTAL:
          return (
            <PokerTvMediaHorizontalList
              screenName="PokerTvMain"
              testID={`poker-tv-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_HORIZONTAL:
          return (
            <PokerTvMediaHorizontalList
              screenName="PokerTvMain"
              testID={`poker-tv-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_GRID:
          return (
            <PokerTvMediaGridList
              screenName="PokerTvMain"
              testID={`poker-tv-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_VERTICAL:
          return (
            <PokerTvMediaVerticalList
              screenName="PokerTvMain"
              testID={`poker-tv-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )

        case SECTION_LAYOUT_TYPE.VIDEO_HORIZONTAL_CAROUSEL:
          return (
            <PokerTVMediaListCarousel
              screenName="PokerTvMain"
              testID={`poker-tv-home-section-${configData?.testID}`}
              series={data}
              configData={configData}
              title={item.sectionTitle}
            />
          )
        default:
          return null
      }
    },
    [pokerTvSectionData, configData, isMidVideoBannerVisible, isTopBannerVisible]
  )

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await store.PokerTvStore.fetchPokerTvHomeData(POKER_TV_SECTIONS.pokerTv, store.AppStateStore.appLanguage)
    setRefreshing(false)
  }).current

  const tabFocusedToPokerTv = (): void => {
    trackEventCleverTap(TRACK_EVENTS.TAB_CHANGED, store.AuthStore, {
      tab_name: POKER_TV_TABS.pokerTv.name
    })

    store.PokerTvStore.setSelectedTab(POKER_TV_TABS.pokerTv.name)
  }

  const submitLowRating = (review: string, rating: number): void => {
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_NEGATIVE_FEEDBACK_CLICKED, store?.AuthStore, {
      text: review,
      emoji: rating,
      header: feedbackData?.lowRatingText,
      subheader: feedbackData?.lowRatingDescription
    })
  }

  const onSubmitPokerTvFeedback = (review: string, rating: number, lowRatingSelected?: boolean): void => {
    const existingFeedback = store.AppStateStore?.pokerTvFeedback || {}
    const newData = {
      pokerTvFeedback: {
        ...existingFeedback,
        feedbackSubmitted: true
      }
    }
    store.AppStateStore.updateUserFireStoreData(newData)

    if (rating && !lowRatingSelected) {
      trackEventCleverTap(TRACK_EVENTS.POKER_TV_FEEDBACK_CLICKED, store?.AuthStore, {
        text: review,
        emoji: rating,
        header: feedbackData?.title,
        subheader: feedbackData?.description
      })

      if (rating <= 3) {
        setHasLowRating(true)
      }
    }
  }

  const fetchInitialData = async (): Promise<void> => {
    try {
      !isInitialDataFetched.current && setLoading(true)
      await store.PokerTvStore.fetchPokerTvHomeConfig()
      await store.PokerTvStore.fetchPokerTvHomeData(POKER_TV_SECTIONS.pokerTv, store.AppStateStore.appLanguage)
      store?.PokerTvStore?.fetchFloaterButtonData(POKER_TV_SECTIONS.pokerTv, store?.AppStateStore?.appLanguage)
      store?.PokerTvStore.fetchPokerTvSearchDefaultData(store?.AppStateStore?.appLanguage)
      isInitialDataFetched.current = true
      setLoading(false)
      if (store?.PokerTvStore?.pokerTvSectionData?.length > 0) {
        store?.PokerTvStore?.setShowFloaterButton(true)
      }
    } catch (e) {
      setLoading(false)
      Logger.log('Error in fetching Poker tv data, [poker tv main]', JSON.stringify(e))
    }
  }

  const onReload = (): void => {
    setLoading(true)
    fetchInitialData()
  }

  useEffect(() => {
    const feedbackConfig = store.AppStaticConfigStore.pokerTvFeedbackConfig
    const firestoreData = store.AppStateStore?.pokerTvFeedback
    if (feedbackConfig?.screen === POKER_TV_TABS.pokerTv.name && !isLoading && pokerTvSectionData?.length) {
      const storedSegment = firestoreData.segmentName || ''
      const visibilityCount = firestoreData.visibilityCount || 0
      const lastSeen = firestoreData.lastSeenTimestamp || 0
      const currentTime = Date.now()
      const visibilityGapInMs = feedbackConfig.visibilityGap * 60 * 60 * 1000

      const isSameSegment = storedSegment === feedbackConfig.segmentName
      const isGapCompleted = currentTime - lastSeen >= visibilityGapInMs
      const isBelowCount = visibilityCount < feedbackConfig.count

      const isNewSegment = !isSameSegment
      const shouldShow = (isNewSegment && feedbackConfig.count) || (isSameSegment && isGapCompleted && isBelowCount && !firestoreData.feedbackSubmitted)

      if (shouldShow) {
        setShowFeedbackModal(true)
        const newData = {
          pokerTvFeedback: {
            visibilityCount: isNewSegment ? 1 : visibilityCount + 1,
            lastSeenTimestamp: currentTime,
            segmentName: feedbackConfig.segmentName,
            feedbackSubmitted: false
          }
        }
        store.AppStateStore.updateUserFireStoreData(newData)
        trackEventCleverTap(TRACK_EVENTS.POKER_TV_FEEDBACK_POPUP_VIEWED, store?.AuthStore, {
          mapped_series_name: null,
          mapped_sub_series_name: null,
          tabs: POKER_TV_TAB_NAME[POKER_TV_TABS.pokerTv.name],
          screen_name: 'PokerTvMain',
          video_name: null
        })
      }
    }
  }, [isLoading])

  useFocusEffect(
    useCallback(() => {
      fetchInitialData()
      tabFocusedToPokerTv()
      return (): void => {
        !store?.PokerTvStore?.pokerTvSectionData?.length && store?.PokerTvStore?.setShowFloaterButton(false)
      }
    }, [])
  )

  if (!isLoading && (!pokerTvSectionData?.length || !sortedConfigData.length)) {
    return <CustomView style={styles.FlatList}>
      {
        (store.PokerTvStore.hasInternet)
          ? <PokerTvError buttonTitle={translate('pokerTv.reload')} onPress={onReload} />
          : <PokerTvNetworkError buttonTitle={translate('pokerTv.reload')} onRetry={onReload}  />
      }
    </CustomView>
  }

  return isLoading ? (
    <LoaderMain />
  ) : (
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
        data={sortedConfigData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        style={styles.FlatList}
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged.current}
        viewabilityConfig={viewabilityConfig}
        contentContainerStyle={PaddingBottomStyle}
        ListHeaderComponent={<PokerTvListHeader testID1={'poker_tv_header_bottom_1'} testID2={'poker_tv_header_bottom_2'} />}
      />
      <Portal name="AppFeedbackPortal">
        <AppFeedbackModal
          isVisible={showFeedbackModal}
          setIsVisible={setShowFeedbackModal}
          showEmojiRatings={!hasLowRating}
          hasLowRatings={hasLowRating}
          title={ hasLowRating ? feedbackData?.lowRatingText : feedbackData?.title}
          description={ hasLowRating ? feedbackData?.lowRatingDescription : feedbackData?.description}
          placeHolder={feedbackData?.placeHolder}
          ratingLabels={feedbackData?.selectionText}
          maxTextLimit={feedbackData?.textLimit}
          submitText={'Submit'}
          submitSuccessText={'Done'}
          onFeedbackSubmit={hasLowRating ? submitLowRating : onSubmitPokerTvFeedback}
          onFeedbackModalHide={() => setHasLowRating(false)}
        />
      </Portal>
      <PokerTvFloaterButton />
    </CustomView>
  )
})