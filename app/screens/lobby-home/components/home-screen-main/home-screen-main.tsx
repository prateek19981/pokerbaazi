import React, { FunctionComponent, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import Reanimated, { runOnJS, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'

import {
  ContactSupportMenu,
  CustomAudio,
  CustomPlotlineWidget,
  CustomTouchableOpacity,
  darkBlurType,
  HEADER_HEIGHT,
  HeaderAddCashButton,
  IconHeader,
  ReanimatedFlatList,
  ScreenHeader,
  ScrollToTopButton,
  ScrollToTopButtonRef,
} from '@components'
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
  trackPlotlineEvent,
} from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { HOME_SECTIONS } from '@constants'

import { HomeScreenSection } from '../home-screen-section'
import { HomeScreenLoader } from '../home-screen-loader'
import { HomeScreenNudges } from '../home-screen-nudges'

import { makeStyles } from './home-screen-main.styles'
import { BlurView } from '@react-native-community/blur'

export interface HomeScreenProps {
  isRefreshing: boolean
  onRefresh: FunctionType
  showFtdTile?: boolean
  appLanguage?: any
  isLoading: boolean
}

const SCROLL_THRESHOLD = 300
const showBlurHeader = Device.isIOS

const keyExtractor = (item: { key: any }, index: any) => `section-${item.key}-${index}`

const HeaderRightComponent = observer(() => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { isNewNotificationsAvailable } = store.UserNotificationsStore
  const navigateToNotifications = useRef(() => {
    navigation.navigate('UserNotifications')
  }).current

  return (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton
        showBalance
        addChipsButtonStyle={Device.isFree ? styles.AddCashButtonFree : styles.AddCashButton}
        amountContainerStyle={styles.AddCashAmountContainer}
        amountTextStyle={Device.isFree ? null : styles.AmountText}
        addCashTextStyle={Device.isFree ? null : styles.AddCashText}
        onPressAddCash={() => {
          AudioPlayer.playClickSound()
          trackEventCleverTap(TRACK_EVENTS.HOME_HEADER_ADD_CASH_BUTTON_CLICK, store.AuthStore)
          navigation.navigate('CashierAddCash')
        }}
      />
      {Device.isFull && (
        <CustomTouchableOpacity testID={'header-notification'} onPress={navigateToNotifications}>
          <IconHeader icon="header-notification" color={colors.palette.white} size={24} style={styles.TableRoundButton} />
          {isNewNotificationsAvailable && (<View style={styles.NotificationDot}/>)}
        </CustomTouchableOpacity>
      )}
    </View>
  )
})

const HeaderCenterComponent = React.memo(
  ({ specialThemeAnthemConfig } : { specialThemeAnthemConfig : { enabled: boolean, audioUri: string, audioTitle:string, isLooping:boolean, imageUri: string }}) => {
    if (specialThemeAnthemConfig?.enabled && specialThemeAnthemConfig.audioUri) {
      return (
        <>
          <CustomAudio.Player audioUri={specialThemeAnthemConfig.audioUri} isLooping={specialThemeAnthemConfig.isLooping} />
          <CustomAudio.Progress title={specialThemeAnthemConfig.audioTitle} imageUri={specialThemeAnthemConfig.imageUri} />
        </>
      )
    } else {
      return <></>
    }
  },
  () => true,
)

const HomeScreenComponent: FunctionComponent<HomeScreenProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isRefreshing, onRefresh, isLoading } = props

  const { fullHomeConfig, specialThemeAnthemConfig, supportConfig } = store.AppStaticConfigStore
  const { recentlyPlayedCashGames } = store.PokerTables
  const { isM0M3User, appLanguage, appSessionCount } = store.AppStateStore
  const { avatarImage } = store.AuthStore

  const { showSupportButtonHome = false, supportCallEnabled = false } = supportConfig || {}
  const { plotlineWidgetOnHomeScreenHeaderBottom } = fullHomeConfig.homeConfig || {}

  const homeScrollRef = useRef(null)
  const isScrollToTopVisible = useSharedValue(false)
  const scrollY = useSharedValue(0)
  const scrollButtonRef = useRef<ScrollToTopButtonRef>()
  const [isLargeSupportButtonVisible, setLargeSupportButtonVisible] = useState(true)

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const divider = 162 + HEADER_HEIGHT
    return {
      opacity: (isLoading && !isRefreshing) ? 1 : (scrollY.value >= 0 ? scrollY.value / divider : 0)
    }
  })

  const overflowHeaderAnimatedStyle = useAnimatedStyle(() => {
    return {
      height: scrollY.value >= 0
        ? HEADER_HEIGHT
        : HEADER_HEIGHT + (-scrollY.value)
    }
  })

  const navigateTo = useRef((data: DeeplinkNavigationDataType, sectionName = '', isHeader = false) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)

    if (data?.redirectionParams?.redirectionUrl === 'Leaderboards') {
      trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_BUTTON_CLICKED, store.AuthStore, { via: 'home' }, true)
    }
    if (sectionName === HOME_SECTIONS.SIT_AND_GO) {
      trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_VIEW_ALL_CLICKED, store.AuthStore, {
        screenName: store.NavigationState.currentRouteName,
      })
    }
    if (sectionName === HOME_SECTIONS.VIDEOS || sectionName === HOME_SECTIONS.LEARN_VIDEOS) {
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

  const onScrollToIndexFailed = useRef(() => {
    homeScrollRef.current?.scrollToOffset({ offset: 0, animated: true })
    setTimeout(() => homeScrollRef.current?.scrollToIndex({ index: 0 }), 100)
  }).current

  const onScrollPress = useRef(() => {
    homeScrollRef.current?.scrollToIndex({ index: 0 })
  }).current

  const onMissionNudgePress = () => {
    const missionIndex = fullHomeConfig?.homeConfig?.sections?.findIndex((section: HomeSectionType) => section.key === HOME_SECTIONS.MISSIONS)
    homeScrollRef.current?.scrollToIndex({ index: missionIndex, viewPosition: 0.5 })
  }

  const showHideScrollToTop = (show: boolean) => {
    if (show) {
      scrollButtonRef.current?.show()
    } else {
      scrollButtonRef.current?.hide()
    }
    // handle contact us button size if available
    if (showSupportButtonHome) {
      runOnJS(setLargeSupportButtonVisible)(!show)
    }
  }

  const onScrollListener = useAnimatedScrollHandler(event => {
    scrollY.value = event.contentOffset.y

    const showScrollToTop = event.contentOffset.y > SCROLL_THRESHOLD
    if (showScrollToTop !== isScrollToTopVisible.value) {
      isScrollToTopVisible.value = showScrollToTop
      runOnJS(showHideScrollToTop)(isScrollToTopVisible.value)
    }
  })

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

  const renderItem = useCallback(({ item, index }) => {

    if ((item.minSessions && item.minSessions > appSessionCount) || (item.maxSessions && item.maxSessions < appSessionCount)) {
      return null
    }

    return (
      <>
        {item.plotlineWidgetOnTop && <CustomPlotlineWidget testID={`${item?.itemsKey}_top`} />}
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
        {item.plotlineWidgetOnBottom && <CustomPlotlineWidget testID={`${item?.itemsKey}_bottom`} />}
      </>
    )
  }, [fullHomeConfig, appLanguage, appSessionCount, isM0M3User.ftdFeaturedCode])

  const HeaderComponent = useMemo(() => {
    return (
      <View style={styles.HeaderBackgroundContainer}>
        <Reanimated.View style={[styles.HeaderBackground, showBlurHeader && styles.HeaderBackgroundBlur, headerAnimatedStyle]}>
          {showBlurHeader ? <BlurView style={styles.HeaderBlurView} blurAmount={20} blurType={darkBlurType} /> : null}
        </Reanimated.View>
        <ScreenHeader
          rightComponent={<HeaderRightComponent />}
          centerComponent={<HeaderCenterComponent specialThemeAnthemConfig={specialThemeAnthemConfig} />}
          avatarImage={avatarImage}
          containerStyle={styles.HeaderContainer}
          showUsername={!specialThemeAnthemConfig?.enabled}
          leftContainerStyle={specialThemeAnthemConfig?.enabled ? styles.LeftContainerSmall : styles.LeftContainerLarge}
          barStyle={isDark ? 'light-content' : 'dark-content'}
        />
        {plotlineWidgetOnHomeScreenHeaderBottom && <CustomPlotlineWidget testID={`homeScreenHeader_bottom`} />}
      </View>
    )
  }, [avatarImage, specialThemeAnthemConfig?.enabled, isDark])

  return (
    <View style={styles.ImageContainer}>
      {
        isLoading ? (
          <HomeScreenLoader />
        ) : (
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
            <ScrollToTopButton ref={scrollButtonRef} onPress={onScrollPress} />
            {showSupportButtonHome ? <ContactSupportMenu isCallEnabled={supportCallEnabled} isFullButtonVisible={isLargeSupportButtonVisible} /> : null}
            <HomeScreenNudges onMissionNudgePress={onMissionNudgePress}/>
          </>
        )
      }
      {HeaderComponent}
    </View>
  )
})

export const HomeScreenMain = memo(HomeScreenComponent)
