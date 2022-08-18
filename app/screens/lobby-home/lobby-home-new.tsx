import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import {
  Alert,
  Animated,
  BackHandler,
  FlatList,
  NativeModules,
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControl,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { ImageStyle } from 'react-native-fast-image'

import {
  AudioPlayerComponent,
  CustomImage,
  CustomImageBackground,
  CustomScrollBar,
  CustomTouchableOpacity,
  FTDBonusTileView,
  HeaderAddCashButton,
  HowToPlayTile,
  IconHeader,
  LeaderboardDailyWinnings,
  Nudge,
  RecentlyPlayedGames,
  ScreenHeader,
  ScrollToTopButton,
  SngListCompact,
  UpdateUsernameTileView,
} from '@components'
import {
  AppHaptics,
  AudioPlayer,
  CustomSvg,
  deeplinkNavigate,
  Device,
  images,
  initBranch,
  Storage,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackScreenView,
} from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { Sentry } from '@services'

import SectionRedirection from './assets/section-redirection.svg'

import { HOME_BANNERS_MARGIN_H, makeStyles } from './lobby-home-new.styles'
import { LangToggle } from './components/lang-toggle/lang-toggle'

export interface LobbyHomeNewProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)
const SCROLL_THRESHOLD = 300

export const LobbyHomeNew: FunctionComponent<LobbyHomeNewProps> = observer(() => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoaded, setLoaded] = useState(false)
  const isInitialDataFetched = useRef(false)
  const homeScrollRef = useRef(null)

  const { homeConfig, specialThemeAnthemConfig, ftdHomeTileConfig } = store.AppStaticConfigStore
  const homeConfigTheme = isDark ? homeConfig?.theme?.darkTheme : homeConfig?.theme?.lightTheme
  const screenMargin = homeConfig?.theme?.screenMargin || HOME_BANNERS_MARGIN_H

  const { recentlyPlayedCashGames } = store.PokerTables

  const { avatarImage, userNickname = '' } = store.AuthStore
  const { isNewNotificationsAvailable } = store.UserNotificationsStore
  const { lastTransaction } = store.PaymentStore
  const { ftdBonus, isUsernameChangeAllowed } = store.UserStore

  const showFtdTile = !ftdBonus.ftdStatus && ftdBonus.ftdFeaturedCode && ftdHomeTileConfig.showBannerOnHome
  const branchUnsubscribe = useRef(null)
  const animatedHeight = useRef(new Animated.Value(0)).current

  const height = 104

  const ftdAnimatedStyle = useRef({
    height: Animated.multiply(animatedHeight, height),
    marginBottom: Animated.multiply(animatedHeight, 24),
    marginTop: Animated.multiply(animatedHeight, 6),
    opacity: animatedHeight,
  }).current

  const getRequiredDetails = async (isInitialDataFetched) => {
    store.CashierStore.getCashierData('balance-home', false, false)
    const params = ['daily_lb_winnings', 'username_status', 'post_signup_bonus_code']
    if (ftdHomeTileConfig?.showBannerOnHome) {
      params.push('ftd_details')
    }
    if (!isInitialDataFetched) {
      store.CashierStore.getPendingBonus(true)
      store.UserNotificationsStore.getNotificationsStatus('Lobby-home')
      params.push('personal_info')
    }
    await store.UserStore.getProfileDetails("Home", params)
  }

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert("Hold on!", translate('commonMessages.exitPokerbaazi'), [
          {
            text: "Cancel",
            onPress: () => null,
            style: "cancel"
          },
          { text: "YES", onPress: () => BackHandler.exitApp() }
        ])
        return true
      }

      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, [])
  )

  useEffect(() => {
    (async () => {
      store.AppStateStore.updateAppSessionCount()
      store.AppBannersStore.fetchAppBanners()
      store.AppStaticConfigStore.fetchAppStaticConfig()
      store.AuthStore.setAutoOpenTrueCallerModal(false)

      trackScreenView("Home")
      branchUnsubscribe.current = await initBranch(navigation, store)

      const iosNotification = await Storage.load('IOS_NOTIFICATION', false)

      if (Device.isAndroid) {
        NativeModules.CTNotification.readOnceAsync(data => {
          if (data?.data) {
            try {
              const item = JSON.parse(data.data)
              deeplinkNavigate(navigation, item, store)
            } catch (err) {
              Sentry.log(`CTNotification Error - ${JSON.stringify(err)}`)
            }
          }
        })
      }

      if (iosNotification) {
        deeplinkNavigate(navigation, iosNotification, store)
        Storage.remove('IOS_NOTIFICATION', false)
      }

      if (store.AppStateStore.showHowToPlayPokerModal) {
        navigation.navigate('HowToPlayPokerModal', 'AUTO_OPEN')
      }

      setLoaded(true)
    })()
    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  const getAppConfig = async() => {
    setRefreshing(true)
    await store.AppConfigStore.fetchAppConfig()
    await store.AppStaticConfigStore.fetchAppStaticConfig()
    setRefreshing(false)
    getRequiredDetails(false)
  }

  const navigateTo = (data, sectionName = "") => {
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    trackCustomEventFirebase(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore,
      {
        bannerName: data.name || "",
        bannerText: data.buttonText || "",
        bannerType: sectionName
      }
    )
    deeplinkNavigate(navigation, data, store, sectionName)
  }

  const navigateToNotifications = () => {
    AudioPlayer.playClickSound()
    navigation.navigate('UserNotifications')
  }

  const onRetryFailedPayment = () => { navigation.navigate('CashierAddCash') }

  useEffect(() => {
    if (isFocused) {
      getRequiredDetails(isInitialDataFetched.current)
      isInitialDataFetched.current = true
    }
  }, [isFocused])

  useEffect(() => {
    StatusBar.setBarStyle(
      isFocused
        ? (isDark ? 'light-content' : 'dark-content')
        : 'light-content',
      false
    )
  }, [isFocused, isDark])

  useEffect(() => {
    if (isLoaded) {
      Animated.timing(animatedHeight, {
        delay: 1000,
        duration: 500,
        toValue: showFtdTile ? 1 : 0,
        useNativeDriver: false,
      }).start()
    }
  }, [showFtdTile, isLoaded])

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton showBalance addChipsButtonStyle={Device.isFree ? styles.AddCashButtonFree : styles.AddCashButton} amountTextStyle={Device.isFree ? null : styles.AmountText} />
      {Device.isFull &&
        <CustomTouchableOpacity onPress={() => navigateToNotifications()}>
          <IconHeader icon='header-notification'
            color={isDark ? colors.palette.white : colors.palette.black}
            size={24}
            style={styles.TableRoundButton} />
          {isNewNotificationsAvailable &&
            <CustomSvg.Svg height='8' width='8' style={styles.NotificationDot}>
              <CustomSvg.Circle cx='4' cy='4' r='4' fill={colors.palette.red06} />
            </CustomSvg.Svg>}
        </CustomTouchableOpacity>
      }
    </View>
  )

  const renderItem = useCallback(({ item }, section) => {

    if (item.redirectionParams?.extraParams?.lang && item.redirectionParams?.extraParams?.lang !== store.AppStateStore.appLanguage) {
      return null
    }

    const animatedButtonScale = new Animated.Value(1)
    const onPressIn = () => {
      AudioPlayer.playClickSound()
      Animated.timing(animatedButtonScale, {
        toValue: 0.95,
        useNativeDriver: true,
        duration: 150,
      }).start()
    }

    const onPressOut = () => {
      Animated.timing(animatedButtonScale, {
        toValue: 1,
        useNativeDriver: true,
        duration: 100,
      }).start()
    }

    const animatedScaleStyle = {
      transform: [{ scale: animatedButtonScale }]
    }

    let width = section.itemWidth
    let height = section.itemHeight
    let marginHorizontalMultiple = 2
    let marginBottomFinal = 16
    let marginRightFinal = section.marginRight
    if (!section.isHorizontal) {
      marginHorizontalMultiple = marginHorizontalMultiple + (section.itemsPerRow - 1)
      width = (Device.screenWidth - (screenMargin * marginHorizontalMultiple)) / section.itemsPerRow
      if (section.forceDimensionsOverride && width > section.itemWidth) width = section.itemWidth
      height = width * section.itemHeight / section.itemWidth
      marginBottomFinal = section.marginBottom
      marginRightFinal = screenMargin
    }

    let borderRadius = 8
    if (section.itemBorderRadius) {
      borderRadius = parseInt(section.itemBorderRadius)
    }

    return (
      <CustomTouchableOpacity
        activeOpacity={1}
        onPress={() => navigateTo(item, section.key)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[
          styles.SectionBanner,
          section.itemShadow && styles.SectionBannerShadow,
          { marginBottom: marginBottomFinal, marginRight: marginRightFinal }
        ]}
      >
        <Animated.View style={animatedScaleStyle}>
          <CustomImage
            resizeMode={'cover'}
            style={{ ...styles.SectionBannerImage, width, height, borderRadius } as ImageStyle}
            source={{ uri: item.imageUri }}
            // placeholder={isDark ? images['image_placeholder_dark'] : images['image_placeholder_light']}
          />
        </Animated.View>
        {section.showTitle && <Text style={[styles.ItemTitle, section.buttonTextStyle ? { ...section.buttonTextStyle } : { ...homeConfigTheme.buttonTextStyle }]}>{item.buttonText}</Text>}
      </CustomTouchableOpacity>
    )
  }, [isDark, store.AppStateStore.appLanguage])

  const indicators = useRef({}).current
  const [wholeWidth, setWholeWidth] = useState({})
  const [visibleWidth, setVisibleWidth] = useState({})

  const renderScrollSection = (section) => {

    const { showCustomScrollbar } = section
    if (showCustomScrollbar && !indicators[section.key]) {
      indicators[section.key] = new Animated.Value(0)
    }

    if (section.isHorizontal) {

      return (
        <View style={styles.SectionBannerContainer}>
          <AnimatedFlatList
            keyExtractor={(item, index) => (`${String(section.key)}-${String(index)}`)}
            data={section.items}
            renderItem={(item) => renderItem(item, section)}
            contentContainerStyle={styles.SectionBannersScrollableView}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={showCustomScrollbar && ((width) => { setWholeWidth({ ...wholeWidth, [section.key]: width }) })}
            onLayout={showCustomScrollbar && (({ nativeEvent: { layout: { width } } }) => setVisibleWidth({ ...visibleWidth, [section.key]: width }))}
            scrollEventThrottle={16}
            onScroll={showCustomScrollbar && Animated.event(
              [{ nativeEvent: { contentOffset: { x: indicators[section.key] } } }],
              { useNativeDriver: true }
            )}
          />
          { showCustomScrollbar && (
            <CustomScrollBar
              indicator={indicators[section.key]}
              visibleWidth={visibleWidth[section.key] || 0}
              wholeWidth={wholeWidth[section.key] || 1}
              containerWidth={50}
              indicatorWidth={15}
            />
          )}
        </View>
      )
    } else {
      const width = `${100 / (section.itemsPerRow || 1)}%`
      return (
        <View style={styles.SectionBannersScrollableVerticalView}>
          {
            section?.items?.map((item, index) => {
              return (
                <View style={{ width }} key={`${String(section.key)}-${String(index)}`}>
                  {renderItem({ item, index }, section)}
                </View>
              )
            })
          }
        </View>
      )
    }
  }

  const renderSectionBody = (section) => {
    if (section.key) {
      switch (section.key) {
        case "RECENTLY_PLAYED":
          return <RecentlyPlayedGames />
        case "SIT_AND_GO":
          return <SngListCompact showCustomScrollbar={section?.showCustomScrollbar}/>
        default:
          if (section.itemsKey) {
            section.items = store.AppConfigStore[section.itemsKey]
          }
          return renderScrollSection(section)
      }
    }
    return null
  }

  const renderSectionHeader = (section) => {
    const animatedButtonScale = new Animated.Value(1)

    const customHeaderMainTitleStyle = section.mainTitleStyle ? { ...homeConfigTheme.mainTitleStyle, ...section.mainTitleStyle } : homeConfigTheme.mainTitleStyle
    const headerMainTitleStyle = { ...styles.SectionMainTitle, ...customHeaderMainTitleStyle }

    const customHeaderSubTitleStyle = section.subTitleStyle ? { ...homeConfigTheme.subTitleStyle, ...section.subTitleStyle } : homeConfigTheme.subTitleStyle
    const headerSubTitleStyle = { ...styles.SectionSubTitle, ...customHeaderSubTitleStyle }

    const onPressIn = () => {
      AudioPlayer.playClickSound()
      Animated.timing(animatedButtonScale, {
        toValue: 0.95,
        useNativeDriver: true,
        duration: 150,
      }).start()
    }

    const onPressOut = () => {
      Animated.timing(animatedButtonScale, {
        toValue: 1,
        useNativeDriver: true,
        duration: 100,
      }).start()
    }

    const animatedScaleStyle = {
      transform: [{ scale: animatedButtonScale }]
    }

    return (
      <>
        <View style={styles.SectionHeader}>
          <View style={styles.SectionHeaderTextContainer}>
            {
              !(section.mainTitle === "") &&
              <Text style={headerMainTitleStyle}>
                {section.mainTitle}
              </Text>
            }
            {
              !(section.subTitle === "") &&
              <Text style={headerSubTitleStyle}>
                {section.subTitle}
              </Text>
            }
          </View>
          {section.sectionRedirection?.redirectionAvailable
            ? <CustomTouchableOpacity
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              onPress={() => {
                if (section.key === 'SIT_AND_GO') {
                  trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_VIEW_ALL_CLICKED, store.AuthStore,
                    { screenName: store.NavigationState.currentRouteName }
                  )
                }
                navigateTo(section.sectionRedirection.deeplinkParams, section.key)
              }}
            >
              <Animated.View
                style={[
                  animatedScaleStyle,
                  styles.SectionHeaderRedirectionContainer,
                  section.sectionRedirection.redirectionContainerStyle
                    ? section.sectionRedirection.redirectionContainerStyle
                    : homeConfigTheme.redirectionContainerStyle
                ]}
              >
                {
                  !(section.sectionRedirection?.redirectionText === "") &&
                  <Text
                    style={[
                      styles.SectionRedirectionText,
                      section.sectionRedirection.redirectionTextStyle
                        ? section.sectionRedirection.redirectionTextStyle
                        : homeConfigTheme.redirectionTextStyle
                    ]}
                  >
                    {section.sectionRedirection?.redirectionText}
                  </Text>
                }
                <SectionRedirection
                  fill={homeConfigTheme.redirectionIconStyle.fill ? homeConfigTheme.redirectionIconStyle.fill : '#000'}
                  width={homeConfigTheme.redirectionIconStyle.width ? homeConfigTheme.redirectionIconStyle.width : 20}/>
              </Animated.View>
            </CustomTouchableOpacity>
            : (section.key === 'LEARN_VIDEOS' ? <LangToggle /> : null)
          }
        </View>
      </>
    )
  }

  const renderSection = (section, index) => {
    if (section.key) {
      switch (section.key) {
        case "RECENTLY_PLAYED":
          if (recentlyPlayedCashGames.length) {
            return (
              <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
                {renderSectionHeader(section)}
                {renderSectionBody(section)}
              </View>
            )
          }
          break

        case "SIT_AND_GO":
          return (
            <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
              {renderSectionHeader(section)}
              {renderSectionBody(section)}
            </View>
          )

        case "COPYRIGHT":
          return (
            <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
              {renderSectionHeader(section)}
            </View>
          )

        case "DAILY_WINNING":
          return (
            <View key={`section-${section.key}-${index}`} style={styles.SectionContainer} onTouchEnd={() => { AudioPlayer.playClickSound() }}>
              <LeaderboardDailyWinnings type={'home'}/>
            </View>
          )

        case "HOW_TO_PLAY_POKER_TILE":
          if (!Device.isFull || store?.AppStateStore?.isM0M3User) {
            return (
              <View key={`section-${section.key}-${index}`}
                style={styles.SectionContainer}
                onTouchEnd={() => { AudioPlayer.playClickSound() }}>
                <HowToPlayTile />
              </View>
            )
          }
          return null

        case "HOW_TO_PLAY":
          if ((!Device.isFull || store?.AppStateStore?.isM0M3User) && section.itemsKey && store.AppConfigStore[section.itemsKey]) {
            return (
              <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
                {renderSectionHeader(section)}
                {renderSectionBody(section)}
              </View>
            )
          }
          return null

        case "FTD_HOME_TILE":
          return (
            <Animated.View key={`section-${section.key}-${index}`} style={[styles.SectionContainer, ftdAnimatedStyle]} onTouchEnd={() => { AudioPlayer.playClickSound() }}>
              <FTDBonusTileView />
            </Animated.View>
          )

        case "UPDATE_USERNAME_HOME_TILE":
          if (isUsernameChangeAllowed && userNickname) {
            return (
              <View key={`section-${section.key}-${index}`} style={styles.SectionContainer} onTouchEnd={() => { AudioPlayer.playClickSound() }}>
                <UpdateUsernameTileView/>
              </View>
            )
          }
          return null

        default:
          if (section.itemsKey && store.AppConfigStore[section.itemsKey]) {
            return (
              <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
                {renderSectionHeader(section)}
                {renderSectionBody(section)}
              </View>
            )
          }
      }
    }
    return null
  }

  const animatedScrollButtonScale = useRef(new Animated.Value(0)).current
  const isScrollToTopVisible = useRef(false)

  const onScrollListener = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const showScrollToTop = e?.nativeEvent?.contentOffset?.y > SCROLL_THRESHOLD
    if (showScrollToTop !== isScrollToTopVisible.current) {
      isScrollToTopVisible.current = showScrollToTop
      Animated.timing(animatedScrollButtonScale, {
        toValue: showScrollToTop ? 1 : 0,
        useNativeDriver: true,
        duration: 200,
      }).start()
    }
  }

  const renderHomeScreen = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={getAppConfig} />}
      ref={homeScrollRef}
      scrollEventThrottle={16}
      onScroll={onScrollListener}
    >
      <View style={styles.SectionParentContainer}>
        {homeConfig.sections.map(renderSection)}
      </View>
    </ScrollView>
  )

  const getCenterComponent = () => {
    if (specialThemeAnthemConfig?.enabled) {
      return (<AudioPlayerComponent audio={translate('mediaPlayer.audio')} isMainPlayer={true} />)
    } else {
      return (<></>)
    }
  }

  return (
    <View style={[styles.Container, homeConfigTheme.homeContainerStyle]}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {
          <>
            <ScreenHeader
              rightComponent={getRightComponent()}
              centerComponent={getCenterComponent()}
              avatarImage={avatarImage}
              containerStyle={styles.HeaderContainer}
              showUsername={!specialThemeAnthemConfig?.enabled}
              leftContainerStyle={specialThemeAnthemConfig?.enabled ? styles.LeftContainerSmall : styles.LeftContainerLarge}
              barStyle={isDark ? 'light-content' : 'dark-content'}
            />
            {renderHomeScreen()}
            <ScrollToTopButton scrollRef={homeScrollRef} scrollScale={animatedScrollButtonScale} useBlurViewForIOS={true} />
            {Device.isFull && lastTransaction.paymentStatus?.toLowerCase() === 'failed' ? (
              <Nudge
                title={'Add cash and head to the felts'}
                description={'Top-up your cash balance now!'}
                actionText={'RETRY NOW'}
                onAction={onRetryFailedPayment}
                onClose={store.PaymentStore.clearLastTransaction}
                containerStyle={{
                  bottom: Device.isIOS ? Device.insetBottom + 44 : 58
                }}
              />
            ) : null}
          </>
        }
      </CustomImageBackground>
    </View>
  )
})
