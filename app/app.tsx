import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AppState, LogBox, AppStateStatus } from 'react-native'
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native'
import * as ReactScreens from 'react-native-screens'
import { observer } from 'mobx-react-lite'
import { AppearanceProvider } from 'react-native-appearance'
import { useKeepAwake } from 'expo-keep-awake'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

import { AudioPlayerComponent, CustomSafeAreaAssets, CustomThemeProvider, Toaster } from '@components'
import { initFonts, initIcons, initTheme } from '@theme'
import { canExit, RootNavigator } from '@navigation'
import { AppStarter, NetworkLogs } from '@screens'
import { initStore, RootStore, RootStoreProvider } from '@models'
import {
  AndroidUtils,
  appTrackingTransparency,
  deeplinkNavigate,
  Device,
  getPackVersion,
  getCommonParams,
  initRemoteImages,
  initSounds,
  setRootNavigation,
  Storage,
  useBackButtonHandler,
  Biometrics,
  BIOMETRICS_RESPONSE,
  BIOMETRICS_STATUS,
  AudioPlayer
} from '@utils'
import { CleverTap, Logger, initFirebaseMessaging, Sentry, Shield, startNetworkLogging, addNotificationListener } from '@services'
import { translate } from '@translate'

import { IntroScreenRef } from './screens/app-starter/app-starter.props'

ReactScreens.enableScreens()
const GestureRootViewStyle = { flex: 1 }

const APP_VERSION_KEY = 'APP_VERSION'

interface AppProps {
  UIApplicationLaunchOptionsRemoteNotificationKey?: any
}
Logger.logsEnabled = false

// `new NativeEventEmitter()` was called with a non-null argument without the required `addListener` method.
// react-native-appearance, react-native-sound, hyper-sdk-react, TruecallerAuthPackage
// https://stackoverflow.com/questions/69538962/new-nativeeventemitter-was-called-with-a-non-null-argument-without-the-requir
LogBox.ignoreLogs(['new NativeEventEmitter'])

const App: FunctionComponent<AppProps> = observer((props: AppProps) => {
  // After suspense mode stable release, we should update to it.
  // Read more: https://reactjs.org/docs/concurrent-mode-suspense.html
  const [canRenderApp, setCanRenderApp] = useState(false) // #1 - Set true to trigger app JSX rendering (everything).

  const starterRef = useRef<IntroScreenRef>()
  const appNavRef = useRef<NavigationContainerRef<any>>()
  const rootStoreRef = useRef<RootStore>(null)
  const rootThemeRef = useRef<any>(null)
  const appStateRef = useRef(AppState.currentState)

  let store = rootStoreRef.current
  let rootTheme = rootThemeRef.current

  const isLoggedIn = !!store?.AuthStore?.isLoggedIn

  setRootNavigation(appNavRef)
  useBackButtonHandler(appNavRef, canExit)
  useKeepAwake('PokerBaazi', { suppressDeactivateWarnings: true })

  const appStateListener = useRef(async (nextAppState: AppStateStatus) => {
    if (!store) return

    const appState = appStateRef.current
    if (appState !== 'active' && nextAppState === 'active') { // MAXIMIZE

      await store.setAppMinimized(false)

    } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') { // MINIMIZE

      // await rootStore.AuthStore.reset()
      await store.setAppMinimized(true)
    }

    appStateRef.current = nextAppState

  }).current

  const onNotificationClickedListener = useRef((event) => {
    try {
      if (event?.data) {
        const item = JSON.parse(event.data)
        if (item) {
          deeplinkNavigate(appNavRef.current, item, store)
        }

        if (Device.isIOS) {
          Sentry.log(`IOS ClevertapNotification : ${JSON.stringify(event.data)}`)
        }
      }
    } catch (e) {
      Sentry.log('Error CleverTapPushNotificationClicked', e)
    }
  }).current

  const appInitialize = async () => {
    await Storage.migrateFromAsyncStorage()
    rootTheme = rootThemeRef.current = await initTheme()
    store = rootStoreRef.current = await initStore()

    if (Device.isAndroid) {
      const previousAppVersion = await Storage.loadString(APP_VERSION_KEY, Device.isRelease)
      const currentAppVersion = getPackVersion()
      if (currentAppVersion !== previousAppVersion) {
        await AndroidUtils.clearCache()
        await Storage.saveString(APP_VERSION_KEY, currentAppVersion, Device.isRelease)
      } else {
        await store.AppAssetsConfigStore.fetchAppAssetsConfig()
      }
    } else {
      await store.AppAssetsConfigStore.fetchAppAssetsConfig()
    }

    initRemoteImages()
    initSounds()
    getCommonParams(true)
    await Promise.all([
      initFonts(),
      initIcons(),
    ])

    // Initialize firebase app
    await store.AuthStore.init()

    // As requested by Avneet, we should not wait for the following calls' execution.
    // This may or may not lead to race condition issues. E.g. following calls may not
    // finish by the time when we already expect their execution results.
    initFirebaseMessaging(store.AuthStore.updateFirebaseDeviceToken)
    appTrackingTransparency()
    store.AppConfigStore.fetchAppConfig()
    store.AppStaticConfigStore.fetchAppStaticConfig()

    AppState.addEventListener('change', appStateListener)
    CleverTap.createNotificationChannel()
    CleverTap.registerForPush()
    CleverTap.addNotificationClickedListener(onNotificationClickedListener)
    Biometrics.initBiometrics(true)
    Logger.init()

    return true

  }

  const logout = async () => {
    await store.logout()
  }

  const appResetSession = async () => {
    await store.appResetSession()
  }

  const appCheckSession = async () => {

    const prevIsLoggedIn = isLoggedIn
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
      starterRef.current?.updateInitStatus('Authenticating Biometrics')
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
      starterRef.current?.updateInitStatus('Logging you in')
      // When we reopen/reload the app, if the user session is no longer valid, we reset user session.
      const checkSession = await store.AuthStore.check(true)
      if (checkSession.networkError) {
        return false
      }

      if (checkSession.success !== prevIsLoggedIn) {
        await appResetSession()
      }
    } else {
      try {
        store.BiometricsStore.toggleBiometrics(false, false)
        await logout()
      } catch (err) {
        Sentry.log(`'[BIOMETRICS_ERROR]': ${err}`)
      }
    }

    return true

  }

  const setSentryUserData = useCallback((isLoggedIn) => {
    if (isLoggedIn && !Device.isDebug) {
      Sentry.setUser({
        id: store?.AuthStore.userId,
        username: store?.AuthStore?.userNickname,
      })
    }
  }, [])

  const startApp = async () => {
    try {
      starterRef.current?.updateInitStatus('Logging you in')
      const checkSessionComplete = await appCheckSession()
      if (checkSessionComplete) {
        // Required to clear the navigation state
        await store.validateNavState()

        starterRef.current?.updateInitStatus('')
        await starterRef.current?.hide()
      } else {
        starterRef.current.disconnect()
      }
    } catch (err) {
      Sentry.log(`'[appCheckSession]': ${err}`)
    }
  }

  const performInitialChecks = useRef(async () => {

    // Check if app is under maintenance
    const appMaintenance = await starterRef.current.checkForMaintenance() || {}
    if (!appMaintenance.enabled) {
      if (appMaintenance.networkError) {
        starterRef.current.disconnect()
      } else {
        starterRef.current.updateInitStatus('Checking for updates')
        // Check for app updates
        const appUpdate = await starterRef.current.checkForUpdate() || {}
        if (!appUpdate.enabled || appUpdate?.silentUpdate) {
          if (appUpdate.networkError) {
            starterRef.current.disconnect()
          } else {
            // Initial checks complete
            Shield.initShieldModule()
            await startApp()
          }
        }
      }
    }
  }).current

  const listenForegroundNotifications = useRef(async () => {
    await addNotificationListener(async (remoteMessage) => {
      if (!store.isAppMinimized && remoteMessage?.data?.is_visible_in_app === '1')
        AudioPlayer.playSoundNew('generic', true)
          .then(() => {
            const { notification, data, messageId, sentTime } = remoteMessage
            store.ToasterStore.showNotification({
              title: notification.title,
              body: notification.body,
              data,
              messageId,
              sentTime,
              duration: 5
            }, {})
          })
    })
  }).current

  useEffect(() => {
    let unsubscribe
    (async () => {
      setSentryUserData(isLoggedIn)

      if (!Device.isRelease) {
        startNetworkLogging({ forceEnable: true })
      }

      // Very basic app initialization, preloads fonts, icons, sounds, images and services
      await appInitialize()
      unsubscribe = await listenForegroundNotifications()

      // After a basic app initialization we should render our init screen and
      // replace native splash screen with a custom one that we control. If we
      // don't do this, we won't be able to update initialization status label.
      setCanRenderApp(true)

      // For handling CleverTap Notification when ios app is in killed state
      if (props.UIApplicationLaunchOptionsRemoteNotificationKey) {
        await Storage.save('IOS_NOTIFICATION', props.UIApplicationLaunchOptionsRemoteNotificationKey.data, false)
      }

    })()

    return () => {
      CleverTap.removeNotificationClickedListener()
      unsubscribe?.()
    }

  }, [])

  return useMemo(() => {

    // Before we show the app, we have to wait for our state to be ready.
    // In the meantime, don't render anything. This will be the background
    // color set in native by rootView's background color. You can replace
    // with your own loading assets if you wish.
    if (!canRenderApp) return null

    // On Android we use immersive mode, where action bar won't show. Variable
    // initialWindowMetrics knows nothing about immersive mode and still thinks
    // action bar is there. So, we help it improve.
    if (Device.isAndroid) {
      CustomSafeAreaAssets.initialWindowMetrics?.insets && (CustomSafeAreaAssets.initialWindowMetrics.insets.bottom = 0)
    }

    // Get initial navigation state from AsyncStorage.
    const initialState = store.initialNavState()

    return (
      <GestureHandlerRootView style={GestureRootViewStyle}>
        <AppearanceProvider>
          <RootStoreProvider value={store}>
            <CustomThemeProvider>
              <CustomSafeAreaAssets.SafeAreaProvider initialMetrics={CustomSafeAreaAssets.initialWindowMetrics}>
                <NavigationContainer ref={appNavRef} initialState={initialState} onStateChange={store.onNavStateChange}>
                  <RootNavigator />
                </NavigationContainer>
                <Toaster />
                <AppStarter ref={starterRef} onRendered={performInitialChecks} onUpdateLaterPress={startApp} onRetryPress={performInitialChecks} />
                <NetworkLogs />
                <AudioPlayerComponent playerType={'hidden'} audio={translate('mediaPlayer.audio')} />
              </CustomSafeAreaAssets.SafeAreaProvider>
            </CustomThemeProvider>
          </RootStoreProvider>
        </AppearanceProvider>
      </GestureHandlerRootView>
    )

  }, [canRenderApp])

})

export default App
