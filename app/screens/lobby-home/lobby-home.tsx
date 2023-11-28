import React, { FunctionComponent, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, BackHandler, NativeEventSubscription, NativeModules, StatusBar, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomAudio, CustomImageBackground, CustomLottieView, CustomTouchableOpacity, HeaderAddCashButton, HomeScreen, IconHeader, Nudge, ScreenHeader, CustomPlotlineWidget } from '@components'
import { pendingDeeplink, CustomSvg, deeplinkNavigate, Device, images, initBranch, parseBool, Storage, trackScreenView, pushNotificationPermission, IOSUtils, AndroidUtils, AudioPlayer, trackEventCleverTap, TRACK_EVENTS, initPlotline, logoutPlotline, getAppInstanceId } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { CleverTap, ErrorHandler, getFirebaseNotificationToken } from '@services'

import { AppLanguage } from '../../models/app-state'
import { LeaderboardCongratulations } from '../drawer-leaderboard/leaderboard-components'
import { makeStyles } from './lobby-home.styles'
import updateLottie from './assets/notification-lottie.json'

const HINDI_LANGUAGE = ['hi_US', 'hi-US', 'hi_IN', 'hi-IN']

export interface LobbyHomeProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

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
        amountTextStyle={Device.isFree ? null : styles.AmountText}
        onPressAddCash={() => {
          AudioPlayer.playClickSound()
          trackEventCleverTap(TRACK_EVENTS.HOME_HEADER_ADD_CASH_BUTTON_CLICK, store.AuthStore)
          navigation.navigate('CashierAddCash')
        }}
      />
      {Device.isFull && (
        <CustomTouchableOpacity testID={'header-notification'} onPress={navigateToNotifications}>
          <IconHeader
            icon="header-notification"
            color={isDark ? colors.palette.white : colors.palette.black}
            size={24}
            style={styles.TableRoundButton}
          />
          {isNewNotificationsAvailable && (
            <CustomSvg.Svg height="8" width="8" style={styles.NotificationDot}>
              <CustomSvg.Circle cx="4" cy="4" r="4" fill={colors.palette.red06} />
            </CustomSvg.Svg>
          )}
        </CustomTouchableOpacity>
      )}
    </View>
  )
})

const HeaderCenterComponent = React.memo(({ specialThemeAnthemConfig }: any) => {
  if (specialThemeAnthemConfig?.enabled && specialThemeAnthemConfig.audioUri) {
    return (
      <>
        <CustomAudio.Player audioUri={specialThemeAnthemConfig.audioUri} isLooping={specialThemeAnthemConfig.isLooping}/>
        <CustomAudio.Progress title={specialThemeAnthemConfig.audioTitle} imageUri={specialThemeAnthemConfig.imageUri}/>
      </>
    )
  } else {
    return <></>
  }
}, () => true)

const LeftIconComponent = ({ isFocused, styles }) => {
  if (isFocused) {
    return <CustomLottieView style={styles.LottieView} source={updateLottie} loop={true} autoPlay={true} />
  } else {
    return <View style={styles.LottieView} />
  }
}

const UpdatePrompt = React.memo(({ showUpdatePrompt, toggleUpdatePrompt, isFocused }: any) => {
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onUpdatePromptPress = useRef(() => navigation.navigate('AppSettingsUpdates')).current

  return showUpdatePrompt ? (
    <Nudge
      title={'New Update Available'}
      description={`Check out what's new`}
      actionText={'View Details'}
      onContainerPress={onUpdatePromptPress}
      onActionItemPress={onUpdatePromptPress}
      onClose={toggleUpdatePrompt}
      containerStyle={styles.UpdateNudgeContainer}
      showDismissIcon={false}
      LeftIconComponent={() => <LeftIconComponent styles={styles} isFocused={isFocused} />}
    />
  ) : null
})

export const LobbyHome: FunctionComponent<LobbyHomeProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isInitialConfigLoading, setIsInitialConfigLoading] = useState(true)
  const [showUpdatePrompt, setShowUpdatePrompt] = useState(parseBool(store.AppUpdateStore.showUpdateNudge))
  const isInitialDataFetched = useRef(false)
  const isExitingApp = useRef(false)
  const isFocused = useIsFocused()

  const { fullHomeConfig, specialThemeAnthemConfig, ftdHomeTileConfig, missionsConfig = {} } = store.AppStaticConfigStore
  const { plotlineWidgetOnHomeScreenHeaderBottom } = fullHomeConfig.homeConfig || {}
  const { missionsEnabled = false } = missionsConfig
  const homeConfigTheme = isDark ? fullHomeConfig?.homeConfig?.theme?.darkTheme : fullHomeConfig?.homeConfig?.theme?.lightTheme

  const { avatarImage } = store.AuthStore

  const branchUnsubscribe = useRef(null)

  const getRequiredDetails = async (isInitialDataFetched: boolean) => {
    store.CashierStore.getCashierData(false, false)
    const params = ['daily_lb_winnings', 'username_status', 'post_signup_bonus_code', 'personalized_target', 'current_lb_stats']
    if (ftdHomeTileConfig?.showBannerOnHome) {
      params.push('ftd_details')
    }
    if (!isInitialDataFetched) {
      store.CashierStore.getPendingBonus(true)
      store.UserStore.getKycRemainingSteps()
      store.UserNotificationsStore.getNotificationsStatus()
      params.push('personal_info')
    }
    await store.UserStore.getProfileDetails('Home', params)
    await store.AuthStore.getTotalPlayersNGE()
    // TODO: Will fetch these details from Profile API once the changes are done in API
    /**
     * Make the API call only in case Missions are enabled in Config
     */
    if (missionsEnabled) {
      await store.MissionsStore.fetchActiveMissions()
    }
    // Check to send app instance id
    const appInstanceId = await getAppInstanceId()
    if (store.UserStore.personalInformation?.appInstanceId !== appInstanceId) {
      await store.UserStore.updateAppInstanceId({ app_instance_id: appInstanceId })
    }
  }

  const getAppConfig = useRef(async () => {
    setRefreshing(true)
    await store.AppStaticConfigStore.fetchAppStaticConfig(true)
    setRefreshing(false)
    getRequiredDetails(false)
  }).current

  const toggleUpdatePrompt = () => {
    setShowUpdatePrompt(!showUpdatePrompt)
  }

  const handleDeviceLanguage = () => {
    const deviceLanguage = Device.isIOS ? IOSUtils.getDeviceDefaultLanguage() : AndroidUtils.getDeviceDefaultLanguage()
    if (HINDI_LANGUAGE.includes(deviceLanguage) && store.AppStateStore.appLanguage !== AppLanguage.HINDI) {
      store.AppStateStore.toggleAppLanguage()
    }
  }

  const onBackPress = useRef(() => {
    if (isExitingApp.current) {
      BackHandler.exitApp()
      return true
    }

    if (store.PokerShuffledStore.isShuffleModalVisible) {
      store.PokerShuffledStore.setShuffleModalVisible(false)
    } else {
      Alert.alert('Hold on!', translate('commonMessages.exitPokerbaazi'), [
        { text: 'Cancel', onPress: () => null, style: 'cancel' },
        {
          text: 'YES',
          onPress: () => {
            isExitingApp.current = true
            BackHandler.exitApp()
          },
        },
      ])
    }
    return true
  }).current

  useEffect(() => {
    let hardwareBackListener: NativeEventSubscription
    if (isFocused) {
      store.UserStore.fetchLeaderboardWinnings()
      getRequiredDetails(isInitialDataFetched.current)
      isInitialDataFetched.current = true
      hardwareBackListener = BackHandler.addEventListener('hardwareBackPress', onBackPress)
    } else {
      hardwareBackListener?.remove()
    }
    return () => {
      hardwareBackListener?.remove()
    }
  }, [isFocused])

  useEffect(() => {
    if (isFocused) {
      StatusBar.setHidden(false, 'fade')
      StatusBar.setBarStyle(isDark ? 'light-content' : 'dark-content', false)
    }
  }, [isDark, isFocused])

  useEffect(() => {
    (async () => {
      try {
        await store.AppStateStore.updateAppSessionCount()
        await store.AppStaticConfigStore.fetchAppStaticConfig()
        setIsInitialConfigLoading(false)
        store.AppBannersStore.fetchAppBanners()
        store.AuthStore.setAutoOpenTrueCallerModal(false)

        trackScreenView('Home')
        branchUnsubscribe.current = await initBranch(navigation, store)

        // To resume clevertap in-app notifications once the app has initialised
        CleverTap.resumeInAppNotification()
        // Get permission for notifications on Android 13 or higher
        pushNotificationPermission(store.AuthStore)

        if (pendingDeeplink.navigationData) {
          deeplinkNavigate(navigation, pendingDeeplink.navigationData, store)
          pendingDeeplink.navigationData = null
        }
        const iosNotification = await Storage.load('IOS_NOTIFICATION', false)

        if (Device.isAndroid) {
          NativeModules.CTNotification.readOnceAsync((data) => {
            if (data?.data) {
              try {
                const item = JSON.parse(data.data)
                deeplinkNavigate(navigation, item, store)
              } catch (err) {
                ErrorHandler.log(`CTNotification Error - ${JSON.stringify(err)}`)
              }
            }
          })
        }

        if (iosNotification) {
          deeplinkNavigate(navigation, iosNotification, store)
          Storage.remove('IOS_NOTIFICATION', false)
        }

        const deviceTokenData = await getFirebaseNotificationToken()
        store.AuthStore.updateFirebaseDeviceToken(deviceTokenData)
        handleDeviceLanguage()

        // Init plotline
        initPlotline(navigation, store)
      } catch (err) {
        console.log('ERROR', err)
      }
    })()
    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
      logoutPlotline()
    }
  }, [])

  const HeaderComponent = useMemo(() => {
    return (
      <>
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
      </>
    )
  }, [avatarImage, specialThemeAnthemConfig?.enabled, isDark])

  const HomeScreenComponent = useMemo(() => {
    return (
      <HomeScreen
        isRefreshing={isRefreshing}
        onRefresh={getAppConfig}
        isLoading={isInitialConfigLoading}
      />
    )
  }, [isRefreshing, isDark, isInitialConfigLoading])

  return (
    <View style={[styles.Container, homeConfigTheme.homeContainerStyle, styles.ContainerBackground]}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {
          <>
            {HeaderComponent}
            {HomeScreenComponent}
            <UpdatePrompt showUpdatePrompt={showUpdatePrompt} toggleUpdatePrompt={toggleUpdatePrompt} isFocused={isFocused} />
          </>
        }
      </CustomImageBackground>
      {store.UserStore.leaderboardWinningsModals.length ? (
        <LeaderboardCongratulations data={store.UserStore.leaderboardWinningsModals} />
      ) : null}
    </View>
  )
})
