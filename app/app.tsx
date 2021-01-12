import './i18n'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AppState, AppStateStatus, LogBox } from 'react-native'
import { NavigationContainer, NavigationContainerRef, CommonActions, useNavigation } from '@react-navigation/native'
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from 'react-native-elements'
import * as ReactScreens from 'react-native-screens'
import * as SplashScreen from 'expo-splash-screen'
import * as SecureStore from 'expo-secure-store'
import { observer } from 'mobx-react-lite'
import { flow } from 'mobx-state-tree'
import { initFonts, initIcons, initTheme } from '@theme'
import { RootNavigator, canExit } from '@navigation'
import { AppUpdate, PokerSetTables as SetTables } from '@screens'
import { RootStoreProvider, RootStore, initStore, useStores } from '@models'
import { config, activateConfig } from '@config'
import deployConfig from './config/deploy.json'

import {
  Device,
  Storage,
  initImages,
  initSounds,
  initVideo,
  setRootNavigation,
  useBackButtonHandler,
  RootNavigation,
} from '@utils'
import { Toaster } from '@components'
import AsyncStorage from '@react-native-community/async-storage'

ReactScreens.enableScreens()
SplashScreen.preventAutoHideAsync().catch(() => {})

const App: React.FunctionComponent = observer(() => {

  // After suspense mode stable release, we should update to it.
  // Read more: https://reactjs.org/docs/concurrent-mode-suspense.html
  const [canRenderApp, setCanRenderApp] = useState(false)
  const [canRenderNav, setCanRenderNav] = useState(false)

  const appNavRef = useRef<NavigationContainerRef>()
  const rootStoreRef = useRef<RootStore>(null)
  const rootThemeRef = useRef<any>(null)
  const autoOpenRef = useRef(null)
  const appStateRef = useRef(AppState.currentState)

  let rootStore = rootStoreRef.current
  let rootTheme = rootThemeRef.current

  let isLoggedIn =
    !!(rootStore &&
    rootStore.AuthDetails &&
    rootStore.AuthDetails.isLoggedIn)

  setRootNavigation(appNavRef)
  useBackButtonHandler(appNavRef, canExit)

  const appInitialize = async () => {

    const result = await Promise.all([
      initFonts(),
      initIcons(),
      initSounds(),
      initImages(),
      initVideo(),
    ])

    rootTheme = rootThemeRef.current = await initTheme()
    rootStore = rootStoreRef.current = await initStore()

    // Initialize firebase app
    await rootStore.AuthDetails.init()
    return true

  }

  const appResetSession = async () => {
    await rootStore.PokerTables.exitAllTables(false)
    await rootStore.AuthDetails.reset(true, rootStore.AuthDetails.autoLogout)
    await rootStore.resetNavState()
  }

  const appCheckSession = async () => {

    const prevIsLoggedIn = isLoggedIn

    // As required by Avneet, in production
    // we should not persist session. Will
    // remove after having Firebase OAuth.
    // if (!Device.isExpo) {
    //   await appResetSession()
    // }

    // If we reopen/reload the app and the
    // session is no longer valid, we reset
    // user session.
    if (!await rootStore.AuthDetails.check(true)) {
      if (prevIsLoggedIn !== isLoggedIn)
        await appResetSession()
    }

    await rootStore.validateNavState()

  }

  const appStateListener = async (nextAppState: AppStateStatus) => {

    const appState = appStateRef.current

    if (rootStore) {

      if (appState !== 'active' && nextAppState === 'active') { // MAXIMIZE
        console.log("App maximize")
        await rootStore.setAppMinimized(false)

        // We don't know for how long our app was minimized,
        // so need to make sure our session is still valid.
        await rootStore.AuthDetails.check()

      }

      if (appState === 'active' && nextAppState !== 'active') { // MINIMIZE
        console.log("App minimize")
        await rootStore.AuthDetails.reset()
        await rootStore.setAppMinimized(true)

        // DEBUG: Uncomment following to disconnect socket right after minimize and see how it's gonna restore
        // connection after app maximize.
        // console.log('[app.tsx] Before DISCONNECTING all tables: ', rootStore.PokerTables.openTables.length)
        // rootStore.PokerTables.openTables.forEach(table => table.c.disconnect())

      }
    }
    appStateRef.current = nextAppState

  }

  const showTorneyAlerts = useCallback(() => {
    if (autoOpenRef.current)
      autoOpenRef.current.showTourneyAlerts()
  }, [])

  const showNavigation = useCallback(() => {
    setCanRenderNav(true)
  }, [])

  useEffect(() => {

    AppState.addEventListener('change', appStateListener)

    ;(async () => {

      // Restore config
      if (deployConfig.MODE !== 'debug') {
        activateConfig(deployConfig.MODE === 'release' ? 'prod' : 'dev')
      } else {
        activateConfig(await AsyncStorage.getItem('env') || 'dev')
      }

      // After initializing the app, we check whether
      // our session (from AsyncStorage) is valid.
      if (!canRenderApp) {

        await appInitialize()
        await appCheckSession()
        setCanRenderApp(true)

      } else {

        // After logout or eject, we need to clear open
        // table information, which is persisted in MST.
        if (!isLoggedIn && rootStore.PokerTables.hasOpenTables) {
          await appResetSession()
        }

      }

    })()

    return () => { // Hmm, is this ever getting called?!
      AppState.removeEventListener('change', appStateListener)
    }

  }, [isLoggedIn])

  return useMemo(() => {

    // Before we show the app, we have to wait for our state to be ready.
    // In the meantime, don't render anything. This will be the background
    // color set in native by rootView's background color. You can replace
    // with your own loading assets if you wish.
    if (!canRenderApp) return null

    // On Android we use immersive mode, where action bar won't show. Veriable
    // initialWindowMetrics knows nothing about immersive mode and still thinks
    // action bar is there. So, we help it improve.
    if (Device.isAndroid) initialWindowMetrics.insets.bottom = 0

    // Otherwise, we're ready to render the app.
    isLoggedIn = rootStore.AuthDetails.isLoggedIn

    // Get initial navigation state from AsyncStorage.
    let initialState = rootStore.initialNavState()

    // Whether to play intro video.
    const hasInitialState = !!initialState

    // We ignore initialState when player is sitting at at least one table.
    // Then we open tables player is sitting at, in app-navigator.tsx.
    // This requires rootStore.PokerTables.autoOpenTables to be resolved!
    if (rootStore.isPlayingTable) initialState = null

    // noinspection RequiredAttributes
    return (
      <ThemeProvider theme={rootTheme}>
        <RootStoreProvider value={rootStore}>
          <SafeAreaProvider initialSafeAreaInsets={initialWindowMetrics.insets}>
            {canRenderNav && (
              <NavigationContainer
                initialState={initialState}
                ref={appNavRef}
                onStateChange={rootStore.onNavStateChange}
              >
                <RootNavigator />
              </NavigationContainer>
            )}
            <SetTables ref={autoOpenRef} />
            <AppUpdate
              shouldPlayIntroVideo={!hasInitialState && !isLoggedIn}
              onFinished={showTorneyAlerts}
              onSplashed={showNavigation}
            />
            <Toaster/>
          </SafeAreaProvider>
        </RootStoreProvider>
      </ThemeProvider>
    )

  }, [isLoggedIn, canRenderApp, canRenderNav])

})

export default App
