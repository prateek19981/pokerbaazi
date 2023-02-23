import React, { FunctionComponent, useMemo, useRef, useState } from 'react'
import { StatusBar, TextInput, View } from 'react-native'

import { AppLogo, AppUpdater, CustomLottieView, CustomPressable, CustomText, initIcons, ProgressBar } from '@components'
import { initTheme, useTheme } from '@theme'
import { useStores } from '@models'

import { LOGO_HEIGHT, makeStyles } from './app-launch-main.styles'
import {
  AndroidUtils,
  appTrackingTransparency,
  Biometrics,
  BIOMETRICS_RESPONSE,
  BIOMETRICS_STATUS,
  CodePush,
  Device,
  getCommonParams,
  getPackVersion,
  initSounds,
  pushNotificationPermission,
  Storage,
  animateTiming
} from '@utils'
import { Audio } from 'expo-av'
import RNBootSplash from 'react-native-bootsplash'
import Animated, { interpolate, useAnimatedProps, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import { checkAppMaintenance, MaintenanceDataInterface, Sentry } from '@services'
import Loading from '../../poker-tables/poker-modals/poker-modal-player-details/assets/emoji-lotties/emoji-lottie-13.json'

const APP_VERSION_KEY = 'APP_VERSION'
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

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

  const progressTextValue = useSharedValue(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.TEXT, true)
  const failedValue = useSharedValue(0, true)
  const animatedLogoValue = useSharedValue(0, true)

  const [progress, setProgress] = useState(0)
  const [isFailed, setIsFailed] = useState(false)
  const [showUpdateModal, setShowUpdateModal] = useState(false)

  const animatedLogoStyle = useAnimatedStyle(() => {
    const scale = interpolate(animatedLogoValue.value, [0, 0.5, 1], [1, 0.5, 1])
    const translateY = animatedLogoValue.value * LOGO_POSITION
    return {
      transform: [
        { translateY },
        { scale }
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

  const failedStyle = useAnimatedStyle(() => {
    return {
      opacity: failedValue.value,
      transform: [{ scale: failedValue.value }]
    }
  }, [])

  const successStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - failedValue.value,
      transform: [{ scale: 1 - failedValue.value }]
    }
  }, [])

  const progressTextProps = useAnimatedProps(() => {
    return {
      text: `${progressTextValue.value}`
    } as any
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
      } else {
        await store.AppAssetsConfigStore.fetchAppAssetsConfig()
      }
    } else {
      await store.AppAssetsConfigStore.fetchAppAssetsConfig()
    }
  }

  const networkError = useRef((from = '') => {
    console.log('Network Error from: ', from, Date.now())
    setIsFailed(true)
    animateTiming(failedValue, 1, { duration: 500 })
  }).current

  const appCheckSession = async () => {

    const time = Date.now()
    console.log('Check Session START', time)
    progressTextValue.value = APP_LAUNCH_PROGRESS.SESSION.TEXT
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
      progressTextValue.value = APP_LAUNCH_PROGRESS.BIOMETRICS.TEXT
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
      progressTextValue.value = APP_LAUNCH_PROGRESS.SESSION.TEXT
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
    console.log(`Check Session END, ${Date.now() - time}ms`)
    await isWait()
    if (checkSessionComplete) {
      setTimeout(() => {
        progressTextValue.value = ''
        store.AppStateStore.setAppLaunchChecksComplete(true)
      }, 50)
    }
  }

  const hideNativeSplash = () => {
    const time = Date.now()
    console.log('Hiding BootSplash START', Date.now())

    progressTextValue.value = APP_LAUNCH_PROGRESS.NATIVE_SPLASH.TEXT
    setProgress(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.START)
    StatusBar.setBarStyle('light-content', false)
    RNBootSplash.hide({ fade: true })
    animateLogo()
    setProgress(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.END)

    console.log(`Hiding BootSplash END, ${Date.now() - time}ms`)
  }

  const appInitialize = async () => {
    const time = Date.now()
    console.log('Initialise App START', time)

    progressTextValue.value = APP_LAUNCH_PROGRESS.INITIALIZE.TEXT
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
    store.AppStaticConfigStore.fetchAppStaticConfig()

    setProgress(APP_LAUNCH_PROGRESS.INITIALIZE.END)
    console.info(`Initialise App END, ${Date.now() - time}ms`)
  }

  const checkForMaintenance = async () => {
    const time = Date.now()
    console.log('Check For Maintenance START', time)

    progressTextValue.value = APP_LAUNCH_PROGRESS.MAINTENANCE.TEXT
    setProgress(APP_LAUNCH_PROGRESS.MAINTENANCE.START)
    let maintenanceData: MaintenanceDataInterface = null
    if (!Device.isDebug) {
      try {
        maintenanceData = await checkAppMaintenance()
      } catch (err) {
        Sentry.log(`Error in fetching maintenance: ${err}`)
      }
    }
    setProgress(APP_LAUNCH_PROGRESS.MAINTENANCE.END)
    console.log(`Check For Maintenance END, ${Date.now() - time}ms`)
    if (maintenanceData?.enabled) {
      navigation.navigate('AppLaunchMaintenance', { maintenanceData })
      return true
    }

    return false

  }

  const checkForUpdates = async () => {
    const time = Date.now()
    console.log('Check For Updates START', time)

    progressTextValue.value = APP_LAUNCH_PROGRESS.UPDATES.TEXT
    setProgress(APP_LAUNCH_PROGRESS.UPDATES.START)
    const appUpdate = await appUpdaterRef.current?.checkForUpdate() || {}
    setProgress(APP_LAUNCH_PROGRESS.UPDATES.END)
    console.log(`Check For Updates END, ${Date.now() - time}ms`)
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

  const NetworkErrorComponent = useMemo(() => (
    <>
      <CustomLottieView style={styles.NoInternetLottie} source={require('./assets/no-internet.json')} autoPlay loop />
      <CustomText style={styles.RetryText}>Network Error</CustomText>
      <CustomPressable style={styles.RetryContainer} onPress={() => CodePush.restartApp(false)}>
        <CustomText style={styles.RetryText}>Retry</CustomText>
      </CustomPressable>
    </>
  ), [])

  return (
    <>
      <View style={styles.Container} onLayout={appLaunchTasks}>
        <Animated.View style={[styles.SuccessFailedContainer, failedStyle]}>
          {isFailed ? NetworkErrorComponent : null}
        </Animated.View>
        <Animated.View style={[styles.SuccessFailedContainer, successStyle]}>
          <Animated.View style={[styles.LogoContainer, animatedLogoStyle]}>
            <AppLogo pbIcon={isDark ? 'normal' : 'black'} logoStyle={styles.LogoStyle} subTitleStyle={styles.SubLogoText} />
          </Animated.View>
          <Animated.View style={animatedLottieStyle}>
            <CustomLottieView style={styles.LoadingLottie} source={Loading} autoPlay loop />
          </Animated.View>
          <View style={styles.ProgressContainer}>
            <AnimatedTextInput animatedProps={progressTextProps} numberOfLines={1} style={styles.ProgressText} editable={false} underlineColorAndroid={null}/>
            <ProgressBar
              progress={progress}
              width={200}
              style={styles.ContainerProgress}
              progressStyle={styles.Progress}
              duration={500}
            />
          </View>
        </Animated.View>
      </View>
      <AppUpdater type={'modal'} onUpdateLaterPress={onUpdateLaterPress} ref={appUpdaterRef} enabled={showUpdateModal}/>
    </>
  )
}
