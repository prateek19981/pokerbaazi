import React, { FunctionComponent, memo, useCallback, useRef } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { useStores } from '@models'
import {
  AppHaptics,
  deeplinkNavigate,
  Device,
  TRACK_EVENTS,
  trackCustomBranchEvent,
  trackCustomEventFirebase,
  trackEventCleverTap,
} from '@utils'

import { ScrollToTopButton, ScrollToTopButtonRef } from '../../scroll-to-top-button'
import { HomeScreenSection } from '../home-screen-section/home-screen-section'

import { makeStyles } from './home-screen.styles'
import { HomeScreenLoader } from '../home-screen-loader/home-screen-loader'
import { CustomFlashList } from '../../custom-flash-list'

export interface HomeScreenProps {
  isRefreshing: boolean
  onRefresh: FunctionType
  isHomeScreenLoaded?: boolean
  showFtdTile?: boolean
  appLanguage?: any
  isNudgeVisible?: boolean
}

const SCROLL_THRESHOLD = 300

const HomeScreenComponent: FunctionComponent<HomeScreenProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()

  const { isRefreshing, onRefresh, isHomeScreenLoaded, isNudgeVisible } = props

  const { homeConfig, ftdHomeTileConfig, isFetchingHomeConfig } = store.AppStaticConfigStore
  const { recentlyPlayedCashGames } = store.PokerTables
  const { isM0M3User, appLanguage } = store.AppStateStore
  const { isUsernameChangeAllowed, personalisedTargets } = store.UserStore
  const { userNickname = '' } = store.AuthStore
  const bannerStore = store.AppConfigStore
  const { ftdBonus } = store.UserStore

  const showFtdTile = !ftdBonus.ftdStatus && ftdBonus.ftdFeaturedCode && ftdHomeTileConfig.showBannerOnHome

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const homeScrollRef = useRef(null)
  const isScrollToTopVisible = useRef(false)
  const scrollButtonRef = useRef<ScrollToTopButtonRef>()

  const navigateTo = useRef((data, sectionName = '') => {
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)

    if (sectionName === 'SIT_AND_GO') {
      trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_VIEW_ALL_CLICKED, store.AuthStore, {
        screenName: store.NavigationState.currentRouteName,
      })
    }
    if (sectionName === 'VIDEOS' || sectionName === 'LEARN_VIDEOS') {
      trackEventCleverTap(TRACK_EVENTS.VIDEO_VIEWED, store.AuthStore, {
        VIDEO_NAME: data?.extraParams?.title,
        VIDEO_URL: data?.redirectionParams?.redirectionUrl,
      }, true)
      !Device.isFull && trackCustomBranchEvent(TRACK_EVENTS.VIDEO_VIEWED, store.AuthStore, {
        VIDEO_NAME: data?.extraParams?.title,
        VIDEO_URL: data?.redirectionParams?.redirectionUrl,
      })
    }
    trackCustomEventFirebase(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      bannerName: data.name || '',
      bannerText: data.buttonText || '',
      bannerType: sectionName,
    })
    deeplinkNavigate(navigation, data, store, sectionName)
  }).current

  const renderItem = useCallback(({ item, index }) => {
    return (
      <HomeScreenSection
        section={item}
        sectionIndex={index}
        homeConfig={homeConfig}
        recentlyPlayedCashGames={recentlyPlayedCashGames}
        navigateTo={navigateTo}
        isM0M3User={isM0M3User}
        isUsernameChangeAllowed={isUsernameChangeAllowed}
        userNickname={userNickname}
        bannerStore={bannerStore}
        isHomeScreenLoaded={isHomeScreenLoaded}
        showFtdTile={showFtdTile}
        appLanguage={appLanguage}
        key={`section-${item.key}-${index}`}
        activeTargets={personalisedTargets?.activeTargets || []}
      />
    )
  }, [homeConfig?.sections])

  const onScrollPress = useRef(() => {
    homeScrollRef?.current?.scrollToIndex({ animated: true, index: 0 })
  }).current

  const onScrollListener = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const showScrollToTop = e?.nativeEvent?.contentOffset?.y > SCROLL_THRESHOLD
    if (showScrollToTop !== isScrollToTopVisible.current) {
      isScrollToTopVisible.current = showScrollToTop
      if (showScrollToTop) {
        scrollButtonRef.current?.show()
      } else {
        scrollButtonRef.current?.hide()
      }
    }
  }

  return (
    <View style={styles.Container}>
    {
      (isRefreshing || isFetchingHomeConfig)
        ? <HomeScreenLoader />
        : <>
            <CustomFlashList
              data={homeConfig?.sections || []}
              renderItem={renderItem}
              estimatedItemSize={200}
              scrollEventThrottle={16}
              contentContainerStyle={styles.SectionParentContainer}
              isRefreshing={isRefreshing}
              onRefresh={onRefresh}
              onScroll={onScrollListener}
              forwardedRef={homeScrollRef}
            />
            <ScrollToTopButton
              ref={scrollButtonRef}
              onPress={onScrollPress}
              useBlurViewForIOS={true}
              containerStyle={isNudgeVisible ? styles.ScrollToTopButton : {}}
            />
          </>
    }
    </View>
  )
})

export const HomeScreen = memo(HomeScreenComponent)
