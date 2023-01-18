import React, { FunctionComponent, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, BackHandler, NativeModules, StatusBar, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AudioPlayerComponent, CustomImageBackground, CustomTouchableOpacity, HeaderAddCashButton, HomeScreen, IconHeader, Nudge, ScreenHeader } from '@components'
import { pendingDeeplink, CustomSvg, deeplinkNavigate, Device, images, initBranch, parseBool, Storage, trackScreenView, pushNotificationPermission, IOSUtils, AndroidUtils } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { CleverTap, getFirebaseNotificationToken, Sentry } from '@services'

import { makeStyles } from './lobby-home.styles'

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
      />
      {Device.isFull && (
        <CustomTouchableOpacity onPress={navigateToNotifications}>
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

const HeaderCenterComponent = React.memo(
  ({ specialThemeAnthemEnabled }: any) => {
    if (specialThemeAnthemEnabled) {
      return <AudioPlayerComponent audio={translate('mediaPlayer.audio')} isMainPlayer={true} />
    } else {
      return <></>
    }
  },
  () => true,
)

const UpdatePrompt = React.memo(
  ({ showUpdatePrompt, toggleUpdatePrompt }: any) => {
    const navigation = useNavigation()

    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const onUpdatePromptPress = useRef(() => navigation.navigate('AppSettingsUpdates')).current

    return showUpdatePrompt ? (
      <Nudge
        title={'A new update is available'}
        description={`Check out what's new for you this week`}
        actionText={'VIEW DETAILS'}
        onAction={onUpdatePromptPress}
        onClose={toggleUpdatePrompt}
        containerStyle={styles.UpdateNudgeContainer}
        showDismissIcon={false}
      />
    ) : null
  },
  () => true,
)

const PaymentFailedNudge = observer(() => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { lastTransaction } = store.PaymentStore

  const onRetryFailedPayment = useRef(() => navigation.navigate('CashierAddCash')).current

  if (lastTransaction.paymentStatus?.toLowerCase() === 'failed') {
    return (
      <Nudge
        title={'Add cash and head to the felts'}
        description={'Top-up your cash balance now!'}
        actionText={'RETRY NOW'}
        onAction={onRetryFailedPayment}
        onClose={store.PaymentStore.clearLastTransaction}
        containerStyle={styles.NudgeContainer}
      />
    )
  }
  return null
})

export const LobbyHome: FunctionComponent<LobbyHomeProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isRefreshing, setRefreshing] = useState(false)
  const [showUpdatePrompt, setShowUpdatePrompt] = useState(parseBool(store?.AppUpdateStore?.updateInfo?.enabled))
  const isInitialDataFetched = useRef(false)
  const isFocused = useIsFocused()

  const { fullHomeConfig, specialThemeAnthemConfig, ftdHomeTileConfig } = store.AppStaticConfigStore
  const homeConfigTheme = isDark ? fullHomeConfig?.homeConfig?.theme?.darkTheme : fullHomeConfig?.homeConfig?.theme?.lightTheme

  const { avatarImage } = store.AuthStore

  const branchUnsubscribe = useRef(null)

  const getRequiredDetails = async (isInitialDataFetched) => {
    store.CashierStore.getCashierData(false, false)
    const params = ['daily_lb_winnings', 'username_status', 'post_signup_bonus_code', 'personalized_target']
    if (ftdHomeTileConfig?.showBannerOnHome) {
      params.push('ftd_details')
    }
    if (!isInitialDataFetched) {
      store.CashierStore.getPendingBonus(true)
      store.UserNotificationsStore.getNotificationsStatus()
      params.push('personal_info')
    }
    await store.UserStore.getProfileDetails('Home', params)
  }

  const getAppConfig = useRef(async () => {
    setRefreshing(true)
    await store.AppStaticConfigStore.fetchAppStaticConfig("")
    setRefreshing(false)
    getRequiredDetails(false)
  }).current

  const toggleUpdatePrompt = () => {
    setShowUpdatePrompt(!showUpdatePrompt)
  }

  const handleDeviceLanguage = () => {
    const { setTutorialInHindi } = store.AppStateStore
    const deviceLanguage = Device.isIOS ? IOSUtils.getDeviceDefaultLanguage() : AndroidUtils.getDeviceDefaultLanguage()
    if (deviceLanguage === 'hi_US' || deviceLanguage === 'hi-US') {
      setTutorialInHindi(true)
    } else {
      setTutorialInHindi(false)
    }
  }

  useEffect(() => {

    const onBackPress = () => {
      if (store.PokerShuffledStore.isShuffleModalVisible) {
        store.PokerShuffledStore.setShuffleModalVisible(false)
      } else {
        Alert.alert('Hold on!', translate('commonMessages.exitPokerbaazi'), [
          { text: 'Cancel', onPress: () => null, style: 'cancel' },
          { text: 'YES', onPress: () => BackHandler.exitApp() },
        ])
      }
      return true
    }

    let hardwareBackListener
    if (isFocused) {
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
        store.AppStateStore.updateAppSessionCount()
        store.AppBannersStore.fetchAppBanners()
        store.AppStaticConfigStore.fetchAppStaticConfig("")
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

        const deviceTokenData = await getFirebaseNotificationToken()
        store.AuthStore.updateFirebaseDeviceToken(deviceTokenData)
        handleDeviceLanguage()
        if (!store.AppStateStore.isTutorialClosed && !store.PokerTables.openTables.length && store?.AppStateStore?.appSessionCount < 3) {
          store.AppStateStore.setStartTutorialVisible(true)
        }

      } catch (err) {
        console.log('ERROR', err)
      }
    })()
    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  const HeaderComponent = useMemo(() => {
    return (
      <ScreenHeader
        rightComponent={<HeaderRightComponent />}
        centerComponent={<HeaderCenterComponent specialThemeAnthemEnabled={specialThemeAnthemConfig?.enabled} />}
        avatarImage={avatarImage}
        containerStyle={styles.HeaderContainer}
        showUsername={!specialThemeAnthemConfig?.enabled}
        leftContainerStyle={specialThemeAnthemConfig?.enabled ? styles.LeftContainerSmall : styles.LeftContainerLarge}
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />
    )
  }, [avatarImage, specialThemeAnthemConfig?.enabled, isDark])

  const HomeScreenComponent = useMemo(() => {
    return (
      <HomeScreen
        isRefreshing={isRefreshing}
        onRefresh={getAppConfig}
        isNudgeVisible={showUpdatePrompt}

      />
    )
  }, [isRefreshing, showUpdatePrompt, isDark])

  return (
    <View style={[styles.Container, homeConfigTheme.homeContainerStyle]}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {
          <>
            {HeaderComponent}
            {HomeScreenComponent}
            {Device.isFull ? <PaymentFailedNudge /> : null}
            <UpdatePrompt showUpdatePrompt={showUpdatePrompt} toggleUpdatePrompt={toggleUpdatePrompt} />
          </>
        }
      </CustomImageBackground>
    </View>
  )
})
