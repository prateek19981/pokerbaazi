import { Lotties } from '@assets'
import { Logger } from '@baazi-games/rn-services-logger'

import {
  AppLogo,
  AppUpdater,
  CustomFastText,
  CustomImage,
  CustomLottieView,
  CustomVideo,
  IAppUpdaterRef,
  initIcons,
  ProgressBar
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { checkAppMaintenance, ErrorHandler, MaintenanceDataInterface } from '@services'
import { colors, darkColors } from '@theme'
import {
  AndroidUtils,
  animateTiming,
  appTrackingTransparency,
  delay,
  Device,
  getCommonParams,
  hideSplash,
  images,
  initSounds,
  PACK_VERSION,
  pushNotificationPermission,
  Storage,
  TraceUtils
} from '@utils'
import { ResizeMode } from 'expo-av'
import React, { FC, forwardRef, MutableRefObject, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { StatusBar, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { LOGO_HEIGHT, makeStyles } from './app-launch-main.styles'

enum SplashTypeEnum {
  VIDEO = 0,
  CUSTOM_ANIMATION = 1,
  IMAGE = 2
}

const APP_VERSION_KEY = 'APP_VERSION'
const SPLASH_TYPE = SplashTypeEnum.IMAGE as SplashTypeEnum
const IS_VIDEO_SPLASH = SPLASH_TYPE === SplashTypeEnum.VIDEO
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

const LOGO_POSITION = -Device.screenHeight / 2 + (Device.insetTop + 30) + LOGO_HEIGHT / 2

interface ICustomAnimationSplashRef {
  animateLogo: () => Promise<void>
}

interface ICustomAnimationSplashProps {
  ref?: ICustomAnimationSplashRef
  isLock: MutableRefObject<boolean>
  queueRef: MutableRefObject<((value: unknown) => void)[]>
  isDark: boolean
}

const CustomAnimationSplash = forwardRef((props: ICustomAnimationSplashProps, ref: Ref<ICustomAnimationSplashRef>) => {

  const { isLock, queueRef, isDark } = props
  const styles = makeStyles(isDark ? darkColors : colors, isDark)

  const animatedLogoValue = useSharedValue(0, true)

  const animatedLogoStyle = useAnimatedStyle(() => {
    const translateY = animatedLogoValue.value * LOGO_POSITION
    return {
      transform: [{ translateY }]
    }
  }, [])

  const animatedLottieStyle = useAnimatedStyle(() => {
    const scale = animatedLogoValue.value
    return {
      transform: [{ scale }]
    }
  }, [])

  const animateLogo = async (): Promise<void> => {
    isLock.current = true
    await animateTiming(animatedLogoValue, 1, { duration: 750, delay: 400 })
    isLock.current = false
    queueRef.current.forEach((resolve: (arg0: boolean) => any) => resolve(true))
    queueRef.current = []
  }

  useImperativeHandle(ref, () => ({ animateLogo }))

  return (
    <>
      <Animated.View style={[styles.LogoContainer, animatedLogoStyle]}>
        <AppLogo pbIcon={isDark ? 'normal' : 'black'} logoStyle={styles.LogoStyle} subTitleStyle={styles.SubLogoText} />
      </Animated.View>
      <Animated.View style={animatedLottieStyle}>
        <CustomLottieView style={styles.LoadingLottie} source={Lotties.Emoji13} autoPlay loop />
      </Animated.View>
    </>
  )
})

interface IVideoSplashProps {
  onVideoCompleted: () => void
  isDark: boolean
}

const VideoSplash: FC<IVideoSplashProps> = (props) => {

  const { onVideoCompleted, isDark } = props
  const styles = makeStyles(isDark ? darkColors : colors, isDark)
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Splash Video doesn't work during a phone call (on Android only)
  // this marks the video as complete in such a case after the duration of current video
  useEffect(() => {
    timeout.current = setTimeout(() => onVideoCompleted(), VIDEO_SPLASH_DURATION)
    return (): void => {
      if (timeout.current) {
        clearTimeout(timeout.current)
      }
    }
  }, [])

  const onPlaybackStatusUpdate = (event: { didJustFinish?: boolean }): void => {
    if (event.didJustFinish) {
      onVideoCompleted()
    }
  }

  return (
    <CustomVideo
      source={{ uri: 'https://mobile.pokerbaazi.com/config/assets/splash/splash-video.mp4' }}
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
export const AppLaunchMain: FC = () => {
  const store = useStores()
  const navigation = useNavigation()
  const isDark = IS_DARK_THEME
  const styles = makeStyles(isDark ? darkColors : colors, isDark)

  const isAppLaunched = useRef<boolean>(false)
  const appLaunchTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const appUpdaterRef = useRef<IAppUpdaterRef>(null)
  const isLock = useRef<boolean>(false)
  const queueRef = useRef<((value: unknown) => void)[]>([])
  const imageSplashRef = useRef<ICustomAnimationSplashRef>(null)
  const isVideoCompleted = useRef(false)
  const isAppLaunchChecksCompleted = useRef(false)
  const isWait = (): Promise<unknown> => (isLock.current ? new Promise((resolve) => queueRef.current.push(resolve)) : Promise.resolve())

  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.TEXT)
  const [showUpdateModal, setShowUpdateModal] = useState(false)

  const progressContainerValue = useSharedValue(SPLASH_TYPE === SplashTypeEnum.VIDEO ? 0 : 1, true)

  const progressContainerStyle = useAnimatedStyle(
    () => ({
      opacity: progressContainerValue.value
    }),
    []
  )

  const checkVersionAssets = async (): Promise<void> => {
    if (Device.isAndroid) {
      const previousAppVersion = await Storage.loadString(APP_VERSION_KEY)
      if (PACK_VERSION !== previousAppVersion) {
        await AndroidUtils.clearCache()
        await Storage.saveString(APP_VERSION_KEY, PACK_VERSION)
      }
    }
    store.AppAssetsConfigStore.fetchAppAssetsConfig()
  }

  const networkError = useRef(async (from = ''): Promise<void> => {
    Logger.info(`Redirecting to Network Error Screen due to ${from}`)
    await isWait()
    await delay(250)
    navigation.navigate('AppLaunchNetworkError')
  }).current

  const startApp = useRef((): void => {
    if (isAppLaunchChecksCompleted.current && (!IS_VIDEO_SPLASH || isVideoCompleted.current)) {
      setProgress(APP_LAUNCH_PROGRESS.VIDEO.END)

      const { hasUserEnrolledForBiometrics, isBiometricsEnforced } = store.BiometricsStore
      const { isLoggedIn } = store.AuthStore

      if (isLoggedIn && isBiometricsEnforced && !hasUserEnrolledForBiometrics) {
        store.AuthStore.reset(true, false)
        store.BiometricsStore.toggleBiometrics(false, false)
      }

      if (!isLoggedIn) {
        store.BiometricsStore.toggleBiometrics(false, false)
      }

      store.AppStateStore.setAppLaunchChecksComplete(true)
    }
  }).current

  const appCheckSession = async (): Promise<void> => {
    setLoadingText(APP_LAUNCH_PROGRESS.SESSION.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.SESSION.START)

    let checkSessionComplete = true

    const checkSession = await store.AuthStore.checkFirebaseSession(true)
    if (checkSession?.networkError) {
      networkError('Check Session')
      checkSessionComplete = false
    }

    if (!checkSession?.networkError && !checkSession?.success) {
      store.appResetSession()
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

  const hideNativeSplash = (): void => {
    setLoadingText(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.START)
    StatusBar.setBarStyle('light-content', true)
    hideSplash()
    imageSplashRef.current?.animateLogo()
    setProgress(APP_LAUNCH_PROGRESS.NATIVE_SPLASH.END)
  }

  const appInitialize = async (): Promise<void> => {
    setLoadingText(APP_LAUNCH_PROGRESS.INITIALIZE.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.INITIALIZE.START)

    await initIcons()
    await checkVersionAssets()
    initSounds()
    getCommonParams(true)
    await store.AuthStore.init()
    appTrackingTransparency()
    pushNotificationPermission()
    store.AppStaticConfigStore.fetchAppStaticConfig()

    if (!Device.isRelease) {
      store.AppStaticConfigStore.validateGameTableComponentsConfig()
    }
    setProgress(APP_LAUNCH_PROGRESS.INITIALIZE.END)
  }

  const checkForMaintenance = async (): Promise<boolean> => {
    setLoadingText(APP_LAUNCH_PROGRESS.MAINTENANCE.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.MAINTENANCE.START)

    let maintenanceData: MaintenanceDataInterface = null
    try {
      if (Device.isRelease) {
        maintenanceData = await checkAppMaintenance()
      }
    } catch (err) {
      ErrorHandler.log(`Error in fetching maintenance: ${err}`)
    }
    setProgress(APP_LAUNCH_PROGRESS.MAINTENANCE.END)
    if (maintenanceData?.enabled) {
      navigation.navigate('AppLaunchMaintenance', { maintenanceData })
      return true
    }

    return false
  }

  const checkForUpdates = async (): Promise<boolean> => {
    setLoadingText(APP_LAUNCH_PROGRESS.UPDATES.TEXT)
    setProgress(APP_LAUNCH_PROGRESS.UPDATES.START)
    const appUpdate = (await appUpdaterRef.current?.checkForUpdate()) || {}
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

  const onUpdateLaterPress = async (): Promise<void> => {
    setShowUpdateModal(false)
    await appCheckSession()
  }

  const appLaunchTasks = async (): Promise<void> => {
    Logger.log('appLaunchTasks called')
    clearTimeout(appLaunchTimerRef.current)
    isAppLaunched.current = true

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

  const onVideoCompleted = useRef((): void => {
    animateTiming(progressContainerValue, 1, { duration: 500 })
    isVideoCompleted.current = true
    startApp()
  }).current

  useEffect(() => {
    Logger.log(`AppLaunchMain Mounted, isAppLaunched.current - ${isAppLaunched.current}`)
    TraceUtils.stopSplashTrace()
    appLaunchTimerRef.current = setTimeout(() => {
      if (!isAppLaunched.current) {
        Logger.log('Calling appLaunchTasks from setTimeout')
        appLaunchTasks()
      }
    }, 500)

    return (): void => {
      clearTimeout(appLaunchTimerRef.current)
    }
  }, [])

  return (
    <>
      <View style={styles.Container}>
        <CustomImage
          source={images.image_app_launch_splash_placeholder}
          style={styles.ImageSplash}
          contentFit={'cover'}
          onLoad={appLaunchTasks}
        />
        {SPLASH_TYPE === SplashTypeEnum.VIDEO
          ? (
            <VideoSplash onVideoCompleted={onVideoCompleted} isDark={IS_DARK_THEME} />
          )
          : SPLASH_TYPE === SplashTypeEnum.CUSTOM_ANIMATION
            ? (
              <CustomAnimationSplash ref={imageSplashRef} isLock={isLock} queueRef={queueRef} isDark={IS_DARK_THEME} />
            )
            : (
              <CustomImage source={images.image_app_launch_splash} style={styles.ImageSplash} contentFit={'cover'} />
            )}
        <Animated.View style={[styles.ProgressContainer, progressContainerStyle]}>
          <CustomFastText style={styles.ProgressText}>{loadingText}</CustomFastText>
          <ProgressBar progress={progress} width={200} style={styles.ContainerProgress} progressStyle={styles.Progress} duration={500} />
        </Animated.View>
      </View>
      <AppUpdater type={'modal'} onUpdateLaterPress={onUpdateLaterPress} ref={appUpdaterRef} enabled={showUpdateModal} />
    </>
  )
}
