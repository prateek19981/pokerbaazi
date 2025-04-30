import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { AppFeedbackModal, CustomFastText, CustomImage, CustomTouchableOpacity, CustomView, PokerTvNetworkError } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'
import { images, Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useFocusEffect } from '@react-navigation/native'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { AppLanguage } from '../../../../models/app-state'
import { RefreshControl, FlatList } from 'react-native'
import { colors } from '@theme'
import { HEADER_HEIGHT, POKER_TV_SECTIONS, POKER_TV_TAB_NAME, POKER_TV_TABS, SECTION_LAYOUT_TYPE } from '@constants'

import { LoaderMain } from '../loader'
import { styles } from '../../poker-tv-home.styles'
import { PokerTvListHeader } from '../poker-tv-list-header/poker-tv-list-header'
import {
  TopBanners,
  DiscoverByTag,
  MidBanner,
  PokerTvLearnCategory,
  PokerTvMediaGridList,
  PokerTvMediaHorizontalList,
  PokerTvMediaVerticalList,
  PokerTvError
} from '../../components'
import { Portal } from '@gorhom/portal'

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

export const PokerTvLearn: React.FC = observer(() => {
  const keyExtractor = (item: ObjectType): string => `poker-tv-learn-item-${item?.sectionKey}-${item?.sectionTitle}`
  const store = useStores()
  const configData = store.PokerTvStore.learnHomeConfig || []
  const sortedConfigData = ([...configData])?.sort((a: ObjectType, b: ObjectType) => (a?.order as number - (b?.order as number)))

  const { learnSectionData } = store.PokerTvStore
  const { appLanguage } = store.AppStateStore
  const feedbackConfig = store.AppStaticConfigStore.pokerTvFeedbackConfig
  const feedbackData = appLanguage == AppLanguage.HINDI ? feedbackConfig?.learn?.hindi : feedbackConfig?.learn.english

  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [hasLowRating, setHasLowRating] = useState(false)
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

  const onPressTranslate = (): void => {
    trackEventCleverTap(TRACK_EVENTS.LANG_CHANGED_POKER_TV, store.AuthStore, {
      lang: appLanguage,
      screen_name: POKER_TV_SECTIONS.learn
    })
    store.AppStateStore.toggleAppLanguage()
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

  const renderItem = useCallback(
    ({ item }) => {
      /** currentSection, config's item.sectionKey === apiData's section id
       *  only additional of series is flexible.
       */

      const currentSection = learnSectionData?.find((section: ObjectType) => section?.id === item?.sectionKey)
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
          return (
            <TopBanners
              logParams={{ source: 'Learn' }}
              video={data?.video}
              bannerImages={data?.banners}
              isTopBannerVisible={isTopBannerVisible}
            />
          )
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
              isYtVideo={item.data?.isYtVideo}
              ytVideo={item.data?.ytVideo}
              isMidVideoBannerVisible={isMidVideoBannerVisible}
            />
          )
        case SECTION_LAYOUT_TYPE.SHORTS_HORIZONTAL:
          return (
            <PokerTvMediaHorizontalList
              screenName='Learn'
              testID={`learn-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_HORIZONTAL:
          return (
            <PokerTvMediaHorizontalList
              screenName='Learn'
              testID={`learn-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_GRID:
          return (
            <PokerTvMediaGridList
              screenName='Learn'
              testID={`learn-home-section-${configData?.testID}`}
              series={data}
              configData={item}
            />
          )
        case SECTION_LAYOUT_TYPE.VIDEO_VERTICAL:
          return (
            <PokerTvMediaVerticalList
              screenName='Learn'
              testID={`learn-home-section-${configData?.testID}`}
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
    [learnSectionData, configData, isMidVideoBannerVisible, isTopBannerVisible ]
  )

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await store.PokerTvStore.fetchPokerTvHomeData(POKER_TV_SECTIONS.learn, store.AppStateStore.appLanguage)
    setRefreshing(false)
  }).current

  const tabFocusedToLearn = (): void => {
    trackEventCleverTap(TRACK_EVENTS.TAB_CHANGED, store.AuthStore, {
      tab_name: POKER_TV_TABS.learn.name
    })
    store.PokerTvStore.setSelectedTab(POKER_TV_TABS.learn.name)
  }

  const fetchInitialData = async (): Promise<void> => {
    try {
      !isInitialDataFetched.current && setLoading(true)
      await store.PokerTvStore.fetchPokerTvHomeConfig()
      await store.PokerTvStore.fetchPokerTvHomeData(POKER_TV_SECTIONS.learn, store.AppStateStore.appLanguage)
      store?.PokerTvStore.fetchPokerTvSearchDefaultData(store?.AppStateStore?.appLanguage)
      isInitialDataFetched.current = true
      setLoading(false)
    } catch (e) {
      setLoading(false)
      Logger.log('Error in fetching Learn poker data, [poker tv learn]', JSON.stringify(e))
    }
  }

  const onReload = (): void => {
    setLoading(true)
    fetchInitialData()
  }

  useEffect(() => {
    const firestoreData = store.AppStateStore?.pokerTvFeedback
    if (feedbackConfig?.screen === POKER_TV_TABS.learn.name && !isLoading && learnSectionData?.length) {
      const storedSegment = firestoreData.segmentName || ''
      const visibilityCount = firestoreData.visibilityCount || 0
      const lastSeen = firestoreData.lastSeenTimestamp || 0
      const currentTime = Date.now()
      const visibilityGapInMs = feedbackConfig.visibilityGap * 60 * 60 * 1000

      const isSameSegment = storedSegment === feedbackConfig.segmentName
      const isGapCompleted = currentTime - lastSeen >= visibilityGapInMs
      const isBelowCount = visibilityCount < feedbackConfig.count

      const isNewSegment = !isSameSegment
      const shouldShow = (isNewSegment && !!feedbackConfig.count) || ( isSameSegment && isGapCompleted && isBelowCount && !firestoreData.feedbackSubmitted )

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
          tabs: POKER_TV_TAB_NAME[POKER_TV_TABS.learn.name],
          screen_name: 'Learn',
          video_name: null
        })
      }
    }
  }, [isLoading])

  useFocusEffect(
    useCallback(() => {
      fetchInitialData()
      tabFocusedToLearn()
    }, [store.AppStateStore.appLanguage])
  )

  if (!isLoading && (!learnSectionData.length || !sortedConfigData.length)) {
    return <CustomView style={styles.FlatList}>
      {
        (store.PokerTvStore.hasInternet)
          ? <PokerTvError buttonTitle={translate('pokerTv.reload')} onPress={onReload} />
          : <PokerTvNetworkError onRetry={onReload} />
      }
    </CustomView>
  }
  return (
    <>
      {isLoading
        ?  <LoaderMain />
        : <CustomView style={styles.FlatList}>
          <FlatList
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                progressViewOffset={HEADER_HEIGHT}
                tintColor={colors.palette.white}
              />
            }
            data={sortedConfigData || []}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            style={styles.FlatList}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={PaddingBottomStyle}
            ListHeaderComponent={<PokerTvListHeader testID1={'learn_header_bottom_1'} testID2={'learn_header_bottom_2'} />}
            onViewableItemsChanged={onViewableItemsChanged.current}
            viewabilityConfig={viewabilityConfig}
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
              maxTextLimit={feedbackData.textLimit}
              submitText={'Submit'}
              submitSuccessText={'Done'}
              onFeedbackSubmit={hasLowRating ? submitLowRating : onSubmitPokerTvFeedback}
              onFeedbackModalHide={() => setHasLowRating(false)}
            />
          </Portal>
        </CustomView>
      }
      {learnSectionData?.length && !isLoading ? <TranslateButton appLanguage={appLanguage} onPress={onPressTranslate} /> : <></>}
    </>
  )
})