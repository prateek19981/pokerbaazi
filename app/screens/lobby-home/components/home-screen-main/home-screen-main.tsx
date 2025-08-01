import React, { FunctionComponent, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RefreshControl, View, ScrollView } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import Reanimated, { runOnJS, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'

import { ContactSupportMenu, CustomAudio, CustomPlotlineWidget, HeaderAddCashButton, ReanimatedFlatList, ScreenHeader } from '@components'
import {
  AppHaptics,
  AudioPlayer,
  deeplinkNavigate,
  Device,
  PLOTLINE_EVENTS,
  TRACK_EVENTS,
  trackCustomBranchEvent,
  trackCustomEventFirebase,
  trackEventCleverTap,
  trackPlotlineEvent
} from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { ACTIVE_AVATAR, HOME_SECTIONS, HEADER_HEIGHT } from '@constants'

import { HomeScreenSection } from '../home-screen-section'
import { HomeScreenLoader } from '../home-screen-loader'
import { HomeScreenNudges } from '../home-screen-nudges'

import { makeStyles } from './home-screen-main.styles'
import { HomeNotificationBell } from '../home-notification-bell'
import { HomeFloatingPSLButton } from '../home-screen-psl-button'

export interface HomeScreenProps {
  isRefreshing: boolean
  onRefresh: FunctionType
  showFtdTile?: boolean
  appLanguage?: string
  isLoading: boolean
}

const keyExtractor = (item: { key: string }, index: number): string => `section-${item.key}-${index}`

const HeaderRightComponent = observer(() => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  return (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton
        showBalance
        addChipsButtonStyle={Device.isFree ? styles.AddCashButtonFree : styles.AddCashButton}
        amountContainerStyle={styles.AddCashAmountContainer}
        amountTextStyle={Device.isFree ? {} : styles.AmountText}
        addCashTextStyle={Device.isFree ? {} : styles.AddCashText}
        onPressAddCash={() => {
          AudioPlayer.playClickSound()
          trackEventCleverTap(TRACK_EVENTS.HOME_HEADER_ADD_CASH_BUTTON_CLICK, store.AuthStore)
          navigation.navigate('CashierAddCash')
        }}
      />
      <HomeNotificationBell />
    </View>
  )
})

const HeaderCenterComponent = React.memo(
  ({ specialThemeAnthemConfigV2 }: { specialThemeAnthemConfigV2: { enabled: boolean; audioUri: string; audioTitle: string; isLooping: boolean; imageUri: string } }) => {
    if (specialThemeAnthemConfigV2?.enabled && specialThemeAnthemConfigV2.audioUri) {
      return (
        <>
          <CustomPlotlineWidget testID={'home_header_music_component_top'} />
          <CustomAudio.Player audioUri={specialThemeAnthemConfigV2.audioUri} isLooping={specialThemeAnthemConfigV2.isLooping} />
          <CustomAudio.Progress title={specialThemeAnthemConfigV2.audioTitle} imageUri={specialThemeAnthemConfigV2.imageUri} />
          <CustomPlotlineWidget testID={'home_header_music_component_bottom'} />
        </>
      )
    } else {
      return <></>
    }
  },
  () => true
)

const HomeScreenComponent: FunctionComponent<HomeScreenProps> = observer((props) => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isRefreshing, onRefresh, isLoading } = props

  const { fullHomeConfig, specialThemeAnthemConfigV2, supportConfig, pslConfig } = store.AppStaticConfigStore
  const { recentlyPlayedCashGames } = store.PokerTables
  const { isM0M3User, appLanguage, appSessionCount, userPartiallyBannedStateId } = store.AppStateStore
  const { ftdFeaturedCode } = store.UserStore
  const { isFloatingButtonEnabled } = pslConfig ?? {}

  const { avatarImage, activeAvatar = ACTIVE_AVATAR.INTERNAL, avatarExternalImage = '' } = store.AuthStore

  const { showSupportButtonHome = false, supportCallEnabled = false } = supportConfig || {}

  const homeScrollRef = useRef<ScrollView>(null)
  const scrollY = useSharedValue(0, true)
  const [isLargeSupportButtonVisible, setLargeSupportButtonVisible] = useState(true)

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const divider = 162 + HEADER_HEIGHT
    return {
      opacity: (isLoading && !isRefreshing) ? 1 : (scrollY.value >= 0 ? scrollY.value / divider : 0)
    }
  })

  const overflowHeaderAnimatedStyle = useAnimatedStyle(() => ({
    height: scrollY.value >= 0
      ? HEADER_HEIGHT
      : HEADER_HEIGHT + (-scrollY.value)
  }))

  const navigateTo = useRef((data: DeeplinkNavigationDataType, sectionName = '', isHeader = false) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)

    if (data?.redirectionParams?.redirectionUrl === 'Leaderboards') {
      trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_BUTTON_CLICKED, store.AuthStore, { via: 'home' }, true)
    }
    if (sectionName === HOME_SECTIONS.SIT_AND_GO) {
      trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_VIEW_ALL_CLICKED, store.AuthStore, {
        screenName: store.NavigationState.currentRouteName
      })
    }
    if (sectionName === HOME_SECTIONS.VIDEOS || sectionName === HOME_SECTIONS.LEARN_VIDEOS) {
      trackEventCleverTap(
        TRACK_EVENTS.VIDEO_VIEWED,
        store.AuthStore,
        {
          VIDEO_NAME: data?.redirectionParams?.extraParams?.title || data?.name,
          VIDEO_URL: data?.redirectionParams?.redirectionUrl
        },
        true
      )
      !Device.isFull &&
        trackCustomBranchEvent(TRACK_EVENTS.VIDEO_VIEWED, {
          VIDEO_NAME: data?.redirectionParams?.extraParams?.title || data?.name,
          VIDEO_URL: data?.redirectionParams?.redirectionUrl
        })
    }

    const bannerName = isHeader ? 'Section header' : data.name || ''

    // common banner clicked event
    trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
      banner_name: bannerName,
      lobby_name: 'Home Screen',
      redirection: data,
      banner_type: sectionName
    }, true, true, Device.isFree)

    trackCustomEventFirebase(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      bannerName,
      bannerText: isHeader ? 'View All' : data.buttonText || '',
      bannerType: sectionName
    })
    deeplinkNavigate(data, sectionName)
  }).current

  const onScrollToIndexFailed = useRef(() => {
    homeScrollRef.current?.scrollToOffset({ offset: 0, animated: true })
    setTimeout(() => homeScrollRef.current?.scrollToIndex({ index: 0 }), 100)
  }).current

  const onMissionNudgePress = (): void => {
    const missionIndex = fullHomeConfig?.homeConfig?.sections?.findIndex((section: HomeSectionType) => section.key === HOME_SECTIONS.MISSIONS)
    if (missionIndex !== -1) {
      homeScrollRef.current?.scrollToIndex({ index: missionIndex, viewPosition: 0.5 })
    }
  }

  const onPSLFloatingButtonPress = useRef((homePSLIndex: number): void => {
    homeScrollRef.current?.scrollToIndex?.({ index: homePSLIndex, viewPosition: 0.5 })
  }).current

  const checkPSLWidgetFocus = useRef((posY: number, layoutHeight: number) => {
    store.PSLStore.onHomeScreenScroll(posY, layoutHeight)
  }).current

  const onScrollListener = useAnimatedScrollHandler((nativeEvent) => {
    const height = nativeEvent.contentSize.height
    const layoutHeight = nativeEvent.layoutMeasurement.height
    const positionY = nativeEvent.contentOffset.y
    const offset = height - layoutHeight
    runOnJS(checkPSLWidgetFocus)(positionY, layoutHeight)
    if (positionY >= 0 && positionY <= offset && Math.abs(positionY - scrollY.value) > 50) {
      if (positionY > scrollY.value) {
        runOnJS(setLargeSupportButtonVisible)(false)
      } else {
        runOnJS(setLargeSupportButtonVisible)(true)
      }

    }
    scrollY.value = positionY
  }, [])

  // update home screen focus state
  useFocusEffect(
    useCallback(() => {
      store.AppStateStore.setHomeScreenFocused(true)
      return (): void => {
        // pause video on home screen de focused
        store.AppStateStore.setHomeScreenNpsVideoSliderPlaying(false)
        store.AppStateStore.setHomeScreenFocused(false)
      }
    }, [])
  )

  useFocusEffect(React.useCallback(() => {
    store.PlotlineStore?.setAutoscrollRef(homeScrollRef)
    return (): void => {
      store.PlotlineStore?.clearAutoscrollRef()
    }
  }, [homeScrollRef.current]))

  useEffect(() => {
    store.PSLStore.setHomeScrollRefTag(homeScrollRef)
    trackPlotlineEvent(PLOTLINE_EVENTS.HOME_SCREEN_LOADED)
  }, [])

  const renderItem = useCallback(({ item, index }) => {

    if ((item.minSessions && item.minSessions > appSessionCount) || (item.maxSessions && item.maxSessions < appSessionCount)) {
      return null
    }

    if (item.stateIds && !item.stateIds.includes(userPartiallyBannedStateId)) {
      return null
    }

    return (
      <HomeScreenSection
        section={item}
        sectionIndex={index}
        homeConfig={fullHomeConfig.homeConfig}
        recentlyPlayedCashGames={recentlyPlayedCashGames}
        navigateTo={navigateTo}
        homeBanners={fullHomeConfig.homeBanners}
        appLanguage={appLanguage}
        scrollY={scrollY}
      />
    )
  }, [fullHomeConfig, appLanguage, appSessionCount, isM0M3User, ftdFeaturedCode, userPartiallyBannedStateId])

  const HeaderComponent = useMemo(() => (
    <View style={styles.HeaderBackgroundContainer}>
      <Reanimated.View style={[styles.HeaderBackground, headerAnimatedStyle]} />
      <ScreenHeader
        rightComponent={<HeaderRightComponent />}
        centerComponent={<HeaderCenterComponent specialThemeAnthemConfigV2={specialThemeAnthemConfigV2} />}
        avatarImage={avatarImage}
        activeAvatar={activeAvatar}
        avatarExternalImage={avatarExternalImage}
        containerStyle={styles.HeaderContainer}
        showUsername={true}
        isSpecialThemeEnabled={specialThemeAnthemConfigV2?.enabled}
        leftContainerStyle={specialThemeAnthemConfigV2?.enabled ? styles.LeftContainerSmall : styles.LeftContainerLarge}
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />
    </View>
  ), [avatarImage, activeAvatar, avatarExternalImage, specialThemeAnthemConfigV2?.enabled, isDark])

  return (
    <View style={styles.ImageContainer}>
      {
        isLoading
          ? (
            <HomeScreenLoader />
          )
          : (
            <>
              <Reanimated.View style={[styles.HeaderOverflow, overflowHeaderAnimatedStyle]} />
              <ReanimatedFlatList
                ref={homeScrollRef}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                refreshControl={<RefreshControl style={styles.RefreshControlStyle} refreshing={isRefreshing} tintColor={colors.palette.white} onRefresh={onRefresh} progressViewOffset={HEADER_HEIGHT} />}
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
              {showSupportButtonHome ? <ContactSupportMenu isCallEnabled={supportCallEnabled} isFullButtonVisible={isLargeSupportButtonVisible} /> : null}
              <HomeScreenNudges onMissionNudgePress={onMissionNudgePress} />
              {isFloatingButtonEnabled ? <HomeFloatingPSLButton onPress={onPSLFloatingButtonPress} /> : null}
            </>
          )
      }
      {HeaderComponent}
    </View>
  )
})

export const HomeScreenMain = memo(HomeScreenComponent)
