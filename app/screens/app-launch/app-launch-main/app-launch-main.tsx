import React, { forwardRef, FunctionComponent, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { StatusBar, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import RNBootSplash from 'react-native-bootsplash'
import { useNavigation } from '@react-navigation/native'

import { AppLogo, AppUpdater, CustomLottieView, CustomText, CustomVideo, CustomAudio, initIcons, ProgressBar, ResizeMode } from '@components'
import { AndroidUtils, animateTiming, appTrackingTransparency, Biometrics, BIOMETRICS_RESPONSE, BIOMETRICS_STATUS, delay, Device, getCommonParams, PACK_VERSION, initSounds, pushNotificationPermission, Storage } from '@utils'
import { colors, initTheme } from '@theme'
import { useStores } from '@models'
import { checkAppMaintenance, MaintenanceDataInterface, Sentry } from '@services'

import Loading from '../../poker-tables/poker-modals/poker-modal-player-details/assets/emoji-lotties/emoji-lottie-13.json'

import { LOGO_HEIGHT, makeStyles } from './app-launch-main.styles'

const APP_VERSION_KEY = 'APP_VERSION'
const IS_VIDEO_SPLASH = true
const IS_DARK_THEME = true
const VIDEO_SPLASH_DURATION = 4 * 1000 // for the splash video of duration of 7.106 sec running on 2x

const APP_LAUNCH_PROGRESS = {
  NATIVE_SPLASH: { START: 10, END: 20, TEXT: 'Initializing' },
  INITIALIZE: { START: 20, END: 40, TEXT: 'Initializing.' },
  MAINTENANCE: { START: 40, END: 60, TEXT: 'Initializing..' },
  UPDATES: { START: 60, END: 80, TEXT: 'Checking for updates...' },
  BIOMETRICS: { START: 80, END: 95, TEXT: 'Authenticating Biometrics...' },
  SESSION: { START: 80, END: 95, TEXT: 'Logging you in...' },
  VIDEO: { START: 0, END: 100, TEXT: 'Logging you in...' }
}

const LOGO_POSITION = (-Device.screenHeight / 2) + (Device.insetTop + 30) + (LOGO_HEIGHT / 2)

interface AppLaunchMainProps {}

const ImageSplash = forwardRef(({ isLock, queueRef, styles, isDark }: any, ref) => {

  const animatedLogoValue = useSharedValue(0, true)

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

  useImperativeHandle(ref, () => ({ animateLogo }))

  return (
    <>
      <Animated.View style={[styles.LogoContainer, animatedLogoStyle]}>
        <AppLogo pbIcon={isDark ? 'normal' : 'black'} logoStyle={styles.LogoStyle} subTitleStyle={styles.SubLogoText} />
      </Animated.View>
      <Animated.View style={animatedLottieStyle}>
        <CustomLottieView style={styles.LoadingLottie} source={Loading} autoPlay loop />
      </Animated.View>
    </>
  )
})

const VideoSplash = ({ onVideoCompleted, styles }) => {
  const timeout = useRef(null)

  // Splash Video doesn't work during a phone call (on Android only)
  // this marks the video as complete in such a case after the duration of current video
  useEffect(() => {
    timeout.current = setTimeout(() => onVideoCompleted(), VIDEO_SPLASH_DURATION)
    return () => clearTimeout(timeout.current)
  }, [])

  const onPlaybackStatusUpdate = event => event.didJustFinish && onVideoCompleted()

  return (
    <CustomVideo
      source={require('./assets/splash-video.mp4')}
      style={styles.VideoStyle}
      resizeMode={ResizeMode.COVER}
      shouldPlay={true}
      isMuted={true}
      isLooping={false}
      useNativeControls={false}
      onEnd={onVideoCompleted}
      onPlaybackStatusUpdate={onPlaybackStatusUpdate}
      rate={1}
      name="App Launch"
    />
  )
}
export const AppLaunchMain: FunctionComponent<AppLaunchMainProps> = () => {
  const store = useStores()
  const navigation = useNavigation()
  const isDark = IS_DARK_THEME
  const styles = makeStyles(colors, isDark)

  const appUpdaterRef = useRef(null)
  const isLock = useRef<boolean>(false)
  const queueRef = useRef<((value: unknown) => void)[]>([])
  const imageSplashRef = useRef(null)
  const isVideoCompleted = useRef(false)
  const isAppLaunchChecksCompleted = useRef(false)
  const isWait = () => isLock.current ? new Promise((resolve) => queueRef.current.push(resolve)) : Promise.resolve()

  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.TEXT)
  const [showUpdateModal, setShowUpdateModal] = useState(false)

  const progressContainerValue = useSharedValue(0, true)

  const progressContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: progressContainerValue.value
    }
  }, [])

  const checkVersionAssets = async () => {
    if (Device.isAndroid) {
      const previousAppVersion = await Storage.loadString(APP_VERSION_KEY)
      if (PACK_VERSION !== previousAppVersion) {
        await AndroidUtils.clearCache()
        await Storage.saveString(APP_VERSION_KEY, PACK_VERSION)
      }
    }
    store.AppAssetsConfigStore.fetchAppAssetsConfig()
  }

  const networkError = useRef(async (from = '') => {
    await isWait()
    await delay(250)
    navigation.navigate('AppLaunchNetworkError')
  }).current

  const startApp = useRef(() => {
    if (isAppLaunchChecksCompleted.current && (!IS_VIDEO_SPLASH || isVideoCompleted.current)) {
      setProgress(APP_LAUNCH_PROGRESS.VIDEO.END)
      store.AppStateStore.setAppLaunchChecksComplete(true)
    }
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
      isAppLaunchChecksCompleted.current = true
      startApp()
    }
  }

  const hideNativeSplash = () => {
    setLoadingText(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.START)
    StatusBar.setBarStyle(isDark ? 'light-content' : 'dark-content', true)
    RNBootSplash.hide({ fade: true })
    imageSplashRef.current?.animateLogo()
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
    CustomAudio.Manager.setAudioModeAsync({ playsInSilentModeIOS: true })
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

  const onVideoCompleted = useRef(() => {
    animateTiming(progressContainerValue, 1, { duration: 500 })
    isVideoCompleted.current = true
    startApp()
  }).current

  return (
    <>
      <View style={styles.Container} onLayout={appLaunchTasks}>
        {
          IS_VIDEO_SPLASH
            ? <VideoSplash onVideoCompleted={onVideoCompleted} styles={styles}/>
            : <ImageSplash ref={imageSplashRef} isLock={isLock} queueRef={queueRef} styles={styles} isDark={isDark}/>
        }
        <Animated.View style={[styles.ProgressContainer, progressContainerStyle]}>
          <CustomText style={styles.ProgressText}>{loadingText}</CustomText>
          <ProgressBar
            progress={progress}
            width={200}
            style={styles.ContainerProgress}
            progressStyle={styles.Progress}
            duration={500}
          />
        </Animated.View>
      </View>
      <AppUpdater type={'modal'} onUpdateLaterPress={onUpdateLaterPress} ref={appUpdaterRef} enabled={showUpdateModal}/>
    </>
  )
}
