import React, { FunctionComponent, memo, useCallback, useEffect, useRef, useState } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent, RefreshControl } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { ContactSupportMenu, CustomFlatList, CustomPlotlineWidget } from '@components'
import {
  AppHaptics,
  deeplinkNavigate,
  Device,
  PLOTLINE_EVENTS,
  TRACK_EVENTS,
  trackCustomBranchEvent,
  trackCustomEventFirebase,
  trackEventCleverTap,
  trackPlotlineEvent,
} from '@utils'
import { useStores } from '@models'

import { ScrollToTopButton, ScrollToTopButtonRef } from '../../scroll-to-top-button'
import { HomeScreenSection } from '../home-screen-section/home-screen-section'
import { HomeScreenLoader } from '../home-screen-loader/home-screen-loader'

import { styles } from './home-screen.styles'

export interface HomeScreenProps {
  isRefreshing: boolean
  onRefresh: FunctionType
  showFtdTile?: boolean
  appLanguage?: any
  isLoading: boolean
}

const SCROLL_THRESHOLD = 300
// const NPS_VIDEO_SLIDER_THRESHOLD = 300

const keyExtractor = (item: { key: any }, index: any) => `section-${item.key}-${index}`

const HomeScreenComponent: FunctionComponent<HomeScreenProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()

  const { isRefreshing, onRefresh, isLoading } = props

  const { fullHomeConfig } = store.AppStaticConfigStore
  const { recentlyPlayedCashGames } = store.PokerTables
  const { isM0M3User, appLanguage, appSessionCount } = store.AppStateStore
  const { isUsernameChangeAllowed, personalisedTargets, kycRemainingSteps } = store.UserStore
  const { userNickname = '' } = store.AuthStore
  const { ftdBonus } = store.UserStore

  const showFtdTile = !ftdBonus.ftdStatus
  const showKycTile = !!kycRemainingSteps?.kycRemainingStep

  const homeScrollRef = useRef(null)
  const isScrollToTopVisible = useRef(false)
  const scrollButtonRef = useRef<ScrollToTopButtonRef>()

  const { showSupportButton = false, isCallEnabled = false } = fullHomeConfig?.homeConfig?.supportHomeConfig || {}
  const [isLargeSupportButtonVisible, setLargeSupportButtonVisible] = useState(true)

  const navigateTo = useRef((data: DeeplinkNavigationDataType, sectionName = '', isHeader = false) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)

    if (data?.redirectionParams?.redirectionUrl === 'Leaderboards') {
      trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_BUTTON_CLICKED, store.AuthStore, { via: 'home' }, true)
    }
    if (sectionName === 'SIT_AND_GO') {
      trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_VIEW_ALL_CLICKED, store.AuthStore, {
        screenName: store.NavigationState.currentRouteName,
      })
    }
    if (sectionName === 'VIDEOS' || sectionName === 'LEARN_VIDEOS') {
      trackEventCleverTap(
        TRACK_EVENTS.VIDEO_VIEWED,
        store.AuthStore,
        {
          VIDEO_NAME: data?.redirectionParams?.extraParams?.title || data?.name,
          VIDEO_URL: data?.redirectionParams?.redirectionUrl,
        },
        true,
      )
      !Device.isFull &&
        trackCustomBranchEvent(TRACK_EVENTS.VIDEO_VIEWED, store.AuthStore, {
          VIDEO_NAME: data?.redirectionParams?.extraParams?.title || data?.name,
          VIDEO_URL: data?.redirectionParams?.redirectionUrl,
        })
    }

    const bannerName = isHeader ? 'Section header' : data.name || ''

    // common banner clicked event
    trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
      banner_name: bannerName,
      lobby_name: 'Home Screen',
      redirection: data,
      banner_type: sectionName,
    })

    trackCustomEventFirebase(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      bannerName,
      bannerText: isHeader ? 'View All' : data.buttonText || '',
      bannerType: sectionName,
    })
    deeplinkNavigate(navigation, data, store, sectionName)
  }).current

  const renderItem = useCallback(
    ({ item, index }) => {
      return (
        <>
          {item.plotlineWidgetOnTop && <CustomPlotlineWidget testID={`${item?.itemsKey}_top`} />}
          <HomeScreenSection
            section={item}
            sectionIndex={index}
            homeConfig={fullHomeConfig.homeConfig}
            recentlyPlayedCashGames={recentlyPlayedCashGames}
            navigateTo={navigateTo}
            isM0M3User={isM0M3User}
            isUsernameChangeAllowed={isUsernameChangeAllowed}
            userNickname={userNickname}
            homeBanners={fullHomeConfig.homeBanners}
            showFtdTile={showFtdTile}
            ftdFeaturedCode={ftdBonus.ftdFeaturedCode}
            showKycTile={showKycTile}
            appLanguage={appLanguage}
            appSessionCount={appSessionCount}
            // key={`section-${item.key}-${index}`}
            activeTargets={personalisedTargets?.activeTargets || []}
          />
          {item.plotlineWidgetOnBottom && <CustomPlotlineWidget testID={`${item?.itemsKey}_bottom`} />}
        </>
      )
    },
    [fullHomeConfig, showKycTile, appLanguage, showFtdTile, isM0M3User, isUsernameChangeAllowed, userNickname, ftdBonus.ftdFeaturedCode],
  )

  const onScrollToIndexFailed = () => {
    homeScrollRef.current?.scrollToOffset({ offset: 0, animated: true })
    setTimeout(() => homeScrollRef.current?.scrollToIndex({ index: 0 }), 100)
  }

  const onScrollPress = useRef(() => {
    homeScrollRef.current?.scrollToIndex({ index: 0 })
  }).current

  // update home screen focus state
  useFocusEffect(
    useCallback(() => {
      store.AppStateStore.setHomeScreenFocused(true)
      return () => {
        // pause video on home screen de focused
        store.AppStateStore.setHomeScreenNpsVideoSliderPlaying(false)
        store.AppStateStore.setHomeScreenFocused(false)
      }
    }, []),
  )

  useEffect(() => {
    trackPlotlineEvent(PLOTLINE_EVENTS.HOME_SCREEN_LOADED)
  }, [])

  // need to reconsider the logic of video playing on scroll after switching ScrollView to Flatlist in Home screen
  // function handleNPSVideoSliderVisiblity(nativeEvent: NativeScrollEvent) {
  //   const { homeScreenNpsVideoSliderLayout, homeScreenNpsVideoSliderPlaying, homeScreenFocused } = store.AppStateStore

  //   if (!nativeEvent || !homeScreenFocused) {
  //     return
  //   }
  //   const {
  //     contentOffset: { y },
  //     layoutMeasurement: { height },
  //   } = nativeEvent

  //   // check if nps slider is visible on screen
  //   if (
  //     y < homeScreenNpsVideoSliderLayout.y + NPS_VIDEO_SLIDER_THRESHOLD &&
  //     y + height > homeScreenNpsVideoSliderLayout.y + NPS_VIDEO_SLIDER_THRESHOLD
  //   ) {
  //     if (!homeScreenNpsVideoSliderPlaying) {
  //       store.AppStateStore.setHomeScreenNpsVideoSliderPlaying(true)
  //     }
  //   } else if (homeScreenNpsVideoSliderPlaying) {
  //     store.AppStateStore.setHomeScreenNpsVideoSliderPlaying(false)
  //   }
  // }

  const onScrollListener = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const showScrollToTop = e?.nativeEvent?.contentOffset?.y > SCROLL_THRESHOLD
    if (showScrollToTop !== isScrollToTopVisible.current) {
      isScrollToTopVisible.current = showScrollToTop
      if (showScrollToTop) {
        scrollButtonRef.current?.show()
      } else {
        scrollButtonRef.current?.hide()
      }

      // handle contact us button size if available
      if (showSupportButton) {
        setLargeSupportButtonVisible(!showScrollToTop)
      }
    }

    // nps video slider playback check
    // handleNPSVideoSliderVisiblity(e?.nativeEvent)
  }

  if (isLoading) {
    return <HomeScreenLoader />
  }

  return (
    <>
      <CustomFlatList
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}
        ref={homeScrollRef}
        scrollEventThrottle={16}
        onScroll={onScrollListener}
        contentContainerStyle={styles.SectionParentContainer}
        horizontal={false}
        initialNumToRender={4}
        data={fullHomeConfig?.homeConfig?.sections || []}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onScrollToIndexFailed={onScrollToIndexFailed}
      />
      <ScrollToTopButton ref={scrollButtonRef} onPress={onScrollPress} />
      {showSupportButton ? <ContactSupportMenu isCallEnabled={isCallEnabled} isFullButtonVisible={isLargeSupportButtonVisible} /> : null}
    </>
  )
})

export const HomeScreen = memo(HomeScreenComponent)
