import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AppState, AppStateStatus } from 'react-native'
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native'
import * as ReactScreens from 'react-native-screens'
import { observer } from 'mobx-react-lite'
import { AppearanceProvider } from 'react-native-appearance'
import { initFonts, initIcons, initTheme } from '@theme'

import {
  AppBlockModal,
  AudioPlayerComponent,
  CustomSafeAreaAssets,
  CustomThemeProvider,
  ScreenshotShareModal,
  Toaster,
} from '@components'
import { canExit, RootNavigator } from '@navigation'
import { AppStarter } from '@screens'
import { initStore, RootStore, RootStoreProvider } from '@models'
import {
  AndroidUtils,
  appTrackingTransparency,
  deeplinkNavigate,
  Device,
  getPackVersion,
  initImages,
  initSounds,
  ScreenshotDetector,
  setRootNavigation,
  Storage,
  useBackButtonHandler,
  checkBiometrics,
  BIOMETRICS_RESPONSE,
  BIOMETRICS_STATUS
} from '@utils'
import { CleverTap, initFirebaseMessaging, Sentry, Shield, ShieldEventsName } from '@services'

import { IntroScreenRef } from './screens/app-starter/app-starter.props'
import { translate } from '@translate'
import { LoginErrorModal } from './components/error-login'
import { Logger } from './services/logger'
import { checkRemoteAssetsUpdate } from './services/remote-assets-updater'

ReactScreens.enableScreens()

const APP_VERSION_KEY = 'APP_VERSION'

interface AppProps {
  UIApplicationLaunchOptionsRemoteNotificationKey?: any
}

const App: FunctionComponent<AppProps> = observer((props: AppProps) => {
  // After suspense mode stable release, we should update to it.
  // Read more: https://reactjs.org/docs/concurrent-mode-suspense.html
  const [canRenderApp, setCanRenderApp] = useState(false) // #1 - Set true to trigger app JSX rendering (everything).
  const [starterReady, setStarterReady] = useState(false) // #2 - This is how we know RN-based splash screen is ready.
  const [canRenderNav, setCanRenderNav] = useState(false) // #3 - Only render navigation after session has been checked.

  const starterRef = useRef<IntroScreenRef>()
  const appNavRef = useRef<NavigationContainerRef<any>>()
  const rootStoreRef = useRef<RootStore>(null)
  const rootThemeRef = useRef<any>(null)
  const screenshotShareModalRef = useRef(null)
  const screenshotListenerRef = useRef(null)
  const appStateRef = useRef(AppState.currentState)
  const loginErrorModalRef = useRef(null)

  let store = rootStoreRef.current
  let rootTheme = rootThemeRef.current

  let isLoggedIn = !!store?.AuthStore?.isLoggedIn
  let isLoginError = !!store?.AuthStore?.isLoginError

  setRootNavigation(appNavRef)
  useBackButtonHandler(appNavRef, canExit)

  const onShieldDeviceResults = useRef(async (eventName, /* data */) => {
    if (eventName === ShieldEventsName.ShieldDeviceResultSuccess) {
      // console.log('onShieldDeviceResults data', data)
      // if (await Shield.restrictAppAccess(data)) {
      //   appBlockModalRef.current && appBlockModalRef.current.blockAppAccess()
      // }
    } else if (eventName === ShieldEventsName.ShieldDeviceResultFailure) {
      // console.log('error', data)
    } else {
      // console.log('Shield incorrect eventName received', eventName, data)
    }
  }).current

  const onScreenshot = useRef(() => {
    screenshotShareModalRef.current && screenshotShareModalRef.current.captureScreenshot()
  }).current

  const attachScreenshotListener = useRef(async () => {
    if (screenshotListenerRef.current === null) {
      screenshotListenerRef.current = await ScreenshotDetector.addScreenshotListener(onScreenshot)
    }
  }).current

  const appStateListener = useRef(async (nextAppState: AppStateStatus) => {
    if (!store) return

    const appState = appStateRef.current

    if (appState !== 'active' && nextAppState === 'active') { // MAXIMIZE

      await store.setAppMinimized(false)

      attachScreenshotListener()
    } else if (appState === 'active' && nextAppState !== 'active') { // MINIMIZE

      // await rootStore.AuthStore.reset()
      await store.setAppMinimized(true)
      if (screenshotListenerRef.current) {
        ScreenshotDetector.removeScreenshotListener(screenshotListenerRef.current)
      }
    }

    appStateRef.current = nextAppState

  }).current

  const appInitialize = async () => {
    if (Device.isAndroid) {
      const previousAppVersion = await Storage.loadString(APP_VERSION_KEY, Device.isRelease)
      const currentAppVersion = getPackVersion()
      if (currentAppVersion !== previousAppVersion) {
        await AndroidUtils.clearCache()
        await Storage.saveString(APP_VERSION_KEY, currentAppVersion, Device.isRelease)
      } else {
        await checkRemoteAssetsUpdate()
      }
    } else {
      await checkRemoteAssetsUpdate()
    }

    await Promise.all([
      initFonts(),
      initIcons(),
      initSounds(),
      initImages(),
    ])

    rootTheme = rootThemeRef.current = await initTheme()
    store = rootStoreRef.current = await initStore()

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
    await attachScreenshotListener()

    Logger.init()

    return true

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
      console.error('BIOMETRICS_ERROR', err)
      Sentry.log(`'[BIOMETRICS_ERROR]': ${err}`)
    }

    let allowAutoLogin: boolean
    if (!isBiometricsEnabled) {
      allowAutoLogin = true
    } else if (isBiometricsEnabledForUser) {
      starterRef.current?.updateInitStatus('Authenticating Biometrics')
      try {
        const biometricsResponse: BIOMETRICS_RESPONSE = await checkBiometrics()
        allowAutoLogin = biometricsResponse.status === BIOMETRICS_STATUS.SUCCESS
      } catch (err) {
        allowAutoLogin = false
        console.error('BIOMETRICS_ERROR', err)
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
      } catch (err) {
        console.error('BIOMETRICS_ERROR', err)
        Sentry.log(`'[BIOMETRICS_ERROR]': ${err}`)
      }
      await appResetSession()
    }

    return true

  }

  const handleStarterRendered = useCallback(() => {
    setStarterReady(true)
  }, [])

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
        setCanRenderNav(true)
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
        if (!appUpdate.enabled) {
          if (appUpdate.networkError) {
            starterRef.current.disconnect()
          } else {
            // Initial checks complete
            Shield.initShieldModule()
            Shield.addDeviceResultsListener(onShieldDeviceResults)
            await startApp()
          }
        }
      }
    }
  }).current

  useEffect(() => {

    (async () => {

      // STEP #2 - Do all kinds of slow initialisations.
      // We MAY NOT render navigation before our session is initialized.
      // This is why we need canRenderNav variable.
      //
      if (starterReady && canRenderApp && !canRenderNav) {
        await performInitialChecks()
      }

      // Adding CleverTap listener when NavigationContainer is ready
      if (canRenderNav) {
        CleverTap.addListener(CleverTap.CleverTapPushNotificationClicked, event => {
          try {
            if (event?.data) {
              const item = JSON.parse(event.data)
              if (item) {
                deeplinkNavigate(appNavRef.current, item, store.AuthStore.isLoggedIn)
              }

              if (Device.isIOS) {
                Sentry.log(`IOS ClevertapNotification : ${event.data}`)
              }
            }
          } catch (e) {
            Sentry.log('Error CleverTapPushNotificationClicked', e)
          }
        })
      }
      // STEP #3 - Hide RN-based splash screen.
      if (starterReady && canRenderApp && canRenderNav) {
        await starterRef.current.hide()
      }

      if (isLoginError) {
        await loginErrorModalRef.current.show()
      } else {
        await loginErrorModalRef.current.hide()
      }

    })()

    return () => {
      CleverTap.removeListener(CleverTap.CleverTapPushNotificationClicked)
    }

  }, [starterReady, canRenderApp, canRenderNav, isLoginError])

  useEffect(() => {
    (async () => {
      setSentryUserData(isLoggedIn)

      // Very basic app initialization, preloads fonts, icons, sounds, images and services
      await appInitialize()

      // After a basic app initialization we should render our init screen and
      // replace native splash screen with a custom one that we control. If we
      // don't do this, we won't be able to update initialization status label.
      setCanRenderApp(true)

      // For handling CleverTap Notification when ios app is in killed state
      if (props.UIApplicationLaunchOptionsRemoteNotificationKey) {
        await Storage.save('IOS_NOTIFICATION', props.UIApplicationLaunchOptionsRemoteNotificationKey.data, false)
      }

    })()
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

    // Otherwise, we're ready to render the app.
    isLoggedIn = store.AuthStore.isLoggedIn
    isLoginError = store.AuthStore.isLoginError

    // Get initial navigation state from AsyncStorage.
    let initialState = store.initialNavState()

    // We ignore initialState when player is sitting at least one table.
    // Then we open tables on which player is sitting, in app-navigator.tsx.
    // This requires rootStore.PokerTables.autoOpenTables to be resolved!
    if (store.isPlayingTable) initialState = null

    // noinspection RequiredAttributes
    return (
      <AppearanceProvider>
        <RootStoreProvider value={store}>
          <CustomThemeProvider>
            <CustomSafeAreaAssets.SafeAreaProvider initialSafeAreaInsets={CustomSafeAreaAssets.initialWindowMetrics?.insets || { bottom: 0, left: 0, right: 0, top: 0, }}>
              {canRenderNav && (
                <NavigationContainer ref={appNavRef} initialState={initialState} onStateChange={store.onNavStateChange}>
                  <RootNavigator />
                </NavigationContainer>
              )}
              <Toaster />
              <AppStarter ref={starterRef}
                onRendered={handleStarterRendered}
                onUpdateLaterPress={startApp}
                onRetryPress={performInitialChecks} />
              <LoginErrorModal ref={loginErrorModalRef} />
              <ScreenshotShareModal ref={screenshotShareModalRef} />
              <AudioPlayerComponent playerType={'hidden'} audio={translate('mediaPlayer.audio')} />
            </CustomSafeAreaAssets.SafeAreaProvider>
          </CustomThemeProvider>
        </RootStoreProvider>
      </AppearanceProvider>
    )

  }, [isLoggedIn, canRenderApp, canRenderNav])

})

export default App
