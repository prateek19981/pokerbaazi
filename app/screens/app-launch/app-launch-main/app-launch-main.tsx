import React, { FunctionComponent, useRef, useState } from 'react'
import { StatusBar, View } from 'react-native'

import { AppLogo, AppUpdater, CustomLottieView, CustomText, initIcons, ProgressBar } from '@components'
import { initTheme, useTheme } from '@theme'
import { useStores } from '@models'

import { LOGO_HEIGHT, makeStyles } from './app-launch-main.styles'
import {
  AndroidUtils,
  animateTiming,
  appTrackingTransparency,
  Biometrics,
  BIOMETRICS_RESPONSE,
  BIOMETRICS_STATUS,
  delay,
  Device,
  getCommonParams,
  getPackVersion,
  initSounds,
  pushNotificationPermission,
  Storage,
} from '@utils'
import { Audio } from 'expo-av'
import RNBootSplash from 'react-native-bootsplash'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import { checkAppMaintenance, MaintenanceDataInterface, Sentry } from '@services'
import Loading from '../../poker-tables/poker-modals/poker-modal-player-details/assets/emoji-lotties/emoji-lottie-13.json'

const APP_VERSION_KEY = 'APP_VERSION'

const APP_LAUNCH_PROGRESS = {
  NATIVE_SPLASH: { START: 10, END: 20, TEXT: 'Initializing' },
  INITIALIZE: { START: 20, END: 40, TEXT: 'Initializing.' },
  MAINTENANCE: { START: 40, END: 60, TEXT: 'Initializing..' },
  UPDATES: { START: 60, END: 80, TEXT: 'Checking for updates...' },
  BIOMETRICS: { START: 80, END: 100, TEXT: 'Authenticating Biometrics...' },
  SESSION: { START: 80, END: 100, TEXT: 'Logging you in...' }
}

const LOGO_POSITION = (-Device.screenHeight / 2) + (Device.insetTop + 30) + (LOGO_HEIGHT / 2)

interface AppLaunchMainProps {}

export const AppLaunchMain: FunctionComponent<AppLaunchMainProps> = () => {
  const store = useStores()
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const appUpdaterRef = useRef(null)
  const isLock = useRef<boolean>(false)
  const queueRef = useRef<((value: unknown) => void)[]>([])
  const isWait = () => isLock.current ? new Promise((resolve) => queueRef.current.push(resolve)) : Promise.resolve()

  const animatedLogoValue = useSharedValue(0, true)

  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.TEXT)
  const [showUpdateModal, setShowUpdateModal] = useState(false)

  const animatedLogoStyle = useAnimatedStyle(() => {
    const translateY = animatedLogoValue.value * LOGO_POSITION
    return {
      transform: [
        { translateY }
      ]
    }
  }, [])

  const animatedLottieStyle = useAnimatedStyle(() => {
    const scale = animatedLogoValue.value
    return {
      transform: [
        { scale }
      ]
    }
  }, [])

  const animateLogo = async () => {
    isLock.current = true
    await animateTiming(animatedLogoValue, 1, { duration: 750, delay: 400 })
    isLock.current = false
    queueRef.current.forEach(resolve => resolve(true))
    queueRef.current = []
  }

  const checkVersionAssets = async () => {
    if (Device.isAndroid) {
      const previousAppVersion = await Storage.loadString(APP_VERSION_KEY)
      const currentAppVersion = getPackVersion()
      if (currentAppVersion !== previousAppVersion) {
        await AndroidUtils.clearCache()
        await Storage.saveString(APP_VERSION_KEY, currentAppVersion)
      }
    }
    store.AppAssetsConfigStore.fetchAppAssetsConfig()
  }

  const networkError = useRef(async (from = '') => {
    await isWait()
    await delay(250)
    navigation.navigate('AppLaunchNetworkError')
  }).current

  const appCheckSession = async () => {

    setLoadingText(APP_LAUNCH_PROGRESS.SESSION.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.SESSION.START)

    let checkSessionComplete = true
    let isBiometricsEnabledForUser = false
    let isBiometricsEnabled = false
    let forceCheckBiometrics = false
    try {
      const { biometricsConfig } = store.AppStaticConfigStore
      isBiometricsEnabled = biometricsConfig?.enabled
      forceCheckBiometrics = biometricsConfig?.force

      if (isBiometricsEnabled) {
        const { isBiometricEnabled } = store.BiometricsStore
        isBiometricsEnabledForUser = isBiometricEnabled
      }
    } catch (err) {
      Sentry.log(`'[BIOMETRICS_ERROR]': ${err}`)
    }

    let allowAutoLogin: boolean
    if (!isBiometricsEnabled) {
      allowAutoLogin = true
    } else if (isBiometricsEnabledForUser) {
      setLoadingText(APP_LAUNCH_PROGRESS.BIOMETRICS.TEXT)
      try {
        const biometricsResponse: BIOMETRICS_RESPONSE = await Biometrics.checkBiometrics()
        allowAutoLogin = biometricsResponse.status === BIOMETRICS_STATUS.SUCCESS
      } catch (err) {
        allowAutoLogin = false
        Sentry.log(`'[BIOMETRICS_ERROR]': ${err}`)
      }
    } else {
      allowAutoLogin = !forceCheckBiometrics
    }

    if (allowAutoLogin) {
      setLoadingText(APP_LAUNCH_PROGRESS.SESSION.TEXT)
      const checkSession = await store.AuthStore.check(true)
      if (checkSession?.networkError) {
        networkError('Check Session')
        checkSessionComplete = false
      }

      if (!checkSession?.networkError && !checkSession?.success) {
        await store.appResetSession()
      }
    } else {
      try {
        store.BiometricsStore.toggleBiometrics(false, false)
        await store.logout()
      } catch (err) {
        Sentry.log(`'[BIOMETRICS_ERROR]': ${err}`)
      }
    }

    setProgress(APP_LAUNCH_PROGRESS.SESSION.END)
    await isWait()
    await delay(250)
    if (checkSessionComplete) {
      setLoadingText('')
      store.AppStateStore.setAppLaunchChecksComplete(true)
    }
  }

  const hideNativeSplash = () => {
    setLoadingText(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.START)
    StatusBar.setBarStyle(isDark ? 'light-content' : 'dark-content', true)
    RNBootSplash.hide({ fade: true })
    animateLogo()
    setProgress(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.END)
  }

  const appInitialize = async () => {

    setLoadingText(APP_LAUNCH_PROGRESS.INITIALIZE.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.INITIALIZE.START)

    await initIcons()
    await checkVersionAssets()
    initSounds()
    getCommonParams(true)
    initTheme()
    Audio.setAudioModeAsync({ playsInSilentModeIOS: true })
    await store.AuthStore.init()
    appTrackingTransparency()
    pushNotificationPermission()
    store.AppStaticConfigStore.fetchDefaultAppStaticConfig()

    if (!Device.isRelease) {
      store.AppStaticConfigStore.validateGameTableComponentsConfig()
    }

    setProgress(APP_LAUNCH_PROGRESS.INITIALIZE.END)
  }

  const checkForMaintenance = async () => {

    setLoadingText(APP_LAUNCH_PROGRESS.MAINTENANCE.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.MAINTENANCE.START)

    let maintenanceData: MaintenanceDataInterface = null
    try {
      maintenanceData = await checkAppMaintenance()
    } catch (err) {
      Sentry.log(`Error in fetching maintenance: ${err}`)
    }
    setProgress(APP_LAUNCH_PROGRESS.MAINTENANCE.END)
    if (maintenanceData?.enabled) {
      navigation.navigate('AppLaunchMaintenance', { maintenanceData })
      return true
    }

    return false

  }

  const checkForUpdates = async () => {

    setLoadingText(APP_LAUNCH_PROGRESS.UPDATES.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.UPDATES.START)
    const appUpdate = await appUpdaterRef.current?.checkForUpdate() || {}
    setProgress(APP_LAUNCH_PROGRESS.UPDATES.END)
    if (appUpdate.networkError) {
      networkError('App Update')
      return true
    }
    if (appUpdate.enabled && !appUpdate?.silentUpdate) {
      // Do nothing as an update is available
      setShowUpdateModal(true)
      return true
    }
    return false
  }

  const onUpdateLaterPress = async () => {
    setShowUpdateModal(false)
    await appCheckSession()
  }

  const appLaunchTasks = async () => {
    hideNativeSplash()
    await appInitialize()
    const isMaintenanceAvailable = await checkForMaintenance()
    if (!isMaintenanceAvailable) {
      const isUpdateAvailable = await checkForUpdates()
      if (!isUpdateAvailable) {
        await appCheckSession()
      }
    }
  }

  return (
    <>
      <View style={styles.Container} onLayout={appLaunchTasks}>
        <Animated.View style={[styles.LogoContainer, animatedLogoStyle]}>
          <AppLogo pbIcon={isDark ? 'normal' : 'black'} logoStyle={styles.LogoStyle} subTitleStyle={styles.SubLogoText} />
        </Animated.View>
        <Animated.View style={animatedLottieStyle}>
          <CustomLottieView style={styles.LoadingLottie} source={Loading} autoPlay loop />
        </Animated.View>
        <View style={styles.ProgressContainer}>
          <CustomText style={styles.ProgressText}>{loadingText}</CustomText>
          <ProgressBar
            progress={progress}
            width={200}
            style={styles.ContainerProgress}
            progressStyle={styles.Progress}
            duration={500}
          />
        </View>
      </View>
      <AppUpdater type={'modal'} onUpdateLaterPress={onUpdateLaterPress} ref={appUpdaterRef} enabled={showUpdateModal}/>
    </>
  )
}
