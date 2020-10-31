import './i18n'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AppState, AppStateStatus, LogBox } from 'react-native'
import { NavigationContainerRef } from '@react-navigation/native'
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from 'react-native-elements'
import * as ReactScreens from 'react-native-screens'
import * as SplashScreen from 'expo-splash-screen'
import * as SecureStore from 'expo-secure-store'
import { observer } from 'mobx-react-lite'
import { flow } from 'mobx-state-tree'
import { initFonts, initIcons, initTheme } from '@theme'
import { Device, Storage, initImages, initSounds, initVideo, setRootNavigation, useBackButtonHandler } from '@utils'
import { AppNavigator, canExit, GuestNavigator } from '@navigation'
import { AppUpdate, PokerSetTables as SetTables } from '@screens'
import { RootStoreProvider, RootStore, initStore, useStores } from '@models'
import config from '@config'

ReactScreens.enableScreens()
SplashScreen.preventAutoHideAsync().catch(() => {})

const App: React.FunctionComponent = observer(() => {

  // After suspense mode stable release, we should update to it.
  // Read more: https://reactjs.org/docs/concurrent-mode-suspense.html
  const [canRender, setCanRender] = useState(false)

  const appNavRef = useRef<NavigationContainerRef>()
  const rootStoreRef = useRef<RootStore>(null)
  const rootThemeRef = useRef<any>(null)
  const autoOpenRef = useRef(null)
  const appStateRef = useRef(AppState.currentState)

  let rootStore = rootStoreRef.current
  let rootTheme = rootThemeRef.current

  let isLoggedIn =
    rootStore &&
    rootStore.AuthDetails &&
    rootStore.AuthDetails.isLoggedIn

  setRootNavigation(appNavRef)
  useBackButtonHandler(appNavRef, canExit)

  const appInitialize = async () => {

    await initFonts()
    await initIcons()
    await initSounds()
    await initImages()
    await initVideo()

    rootTheme = rootThemeRef.current = await initTheme()
    rootStore = rootStoreRef.current = await initStore()

    return true

  }

  const appCheckSession = async () => {

    if (!await rootStore.AuthDetails.check(true)) {
      await rootStore.PokerTables.resetOpenTables(false)
      await rootStore.resetNavState()
      isLoggedIn = false
    } else {
      isLoggedIn = true
    }

  }

  const appStateListener = async (nextAppState: AppStateStatus) => {

    const appState = appStateRef.current

    if (appState !== 'active' && nextAppState === 'active') { // MAXIMIZE

      await rootStore.setAppMinimized(false)

      // We don't know for how long our app was minimized,
      // so need to make sure our session is still valid.
      await rootStore.AuthDetails.check()

    }

    if (appState === 'active' && nextAppState !== 'active') { // MINIMIZE
      await rootStore.setAppMinimized(true)
      await rootStore.AuthDetails.reset()
    }

    appStateRef.current = nextAppState

  }

  useEffect(() => {

    // console.log(Date.now(), 'useEffect - Attaching appStateListener')
    AppState.addEventListener('change', appStateListener)

    ;(async () => {

      // console.log(Date.now(), 'useEffect - Before appInitialize, canRender: ', canRender)

      // After initializing the app, we check whether
      // our session (from AsyncStorage) is valid.
      if (!canRender && await appInitialize()) {

        // console.log(Date.now(), 'useEffect - appInitialize OK, now calling appCheckSession')
        await appCheckSession()

        // console.log(Date.now(), 'useEffect - Now setCanRender(true)!')

        // Now can render
        setCanRender(true)

      } else {

        // console.log(Date.now(), 'useEffect - appInitialize SKIP, now can clear open table state')

        // After logout or eject, we need to clear open
        // table information, which is persisted in MST.
        if (!isLoggedIn && rootStore.PokerTables.hasOpenTables) {
          // console.log(Date.now(), 'useEffect - Clearing open tables information #2: ', rootStore.PokerTables.hasOpenTables)
          await rootStore.PokerTables.resetOpenTables(false)
          await rootStore.resetNavState()
        }

      }

    })()

    return () => { // Hmm, is this ever getting called?!
      // console.log(Date.now(), 'useEffect - Detaching appStateListener')
      AppState.removeEventListener('change', appStateListener)
    }

  }, [isLoggedIn])

  return useMemo(() => {

    // Before we show the app, we have to wait for our state to be ready.
    // In the meantime, don't render anything. This will be the background
    // color set in native by rootView's background color. You can replace
    // with your own loading component if you wish.
    if (!canRender) return null

    // On Android we use immersive mode, where action bar won't show. Veriable
    // initialWindowMetrics knows nothing about immersive mode and still thinks
    // action bar is there. So, we help it improve.
    if (Device.isAndroid) initialWindowMetrics.insets.bottom = 0

    // Otherwise, we're ready to render the app.
    isLoggedIn = rootStore.AuthDetails.isLoggedIn

    // Get initial navigation state from AsyncStorage.
    let initialState = rootStore.initialNavState()

    // Whether to play intro video.
    const hasInitialState = !initialState

    // We ignore initialState when player is sitting at at least one table.
    // Then we open tables player is sitting at, in app-navigator.tsx.
    // This requires rootStore.PokerTables.autoOpenTables to be resolved!
    if (rootStore.isPlayingTable) initialState = null

    // The moment of truth...
    // console.log(
    //   Date.now(),
    //   'useMemo - RENDER: ',
    //   JSON.stringify({
    //     activeTable: rootStore.PokerTables.activeTable ? '[TABLE]' : null,
    //     openTables: rootStore.PokerTables.openTables.length,
    //     isLoggedIn,
    //     canRender,
    //   }),
    // )

    return (
      <ThemeProvider theme={rootTheme}>
        <RootStoreProvider value={rootStore}>
          <SafeAreaProvider initialSafeAreaInsets={initialWindowMetrics.insets}>
            {isLoggedIn
              ? <AppNavigator ref={appNavRef} onStateChange={rootStore.onNavStateChange} initialState={initialState} />
              : <GuestNavigator ref={appNavRef} onStateChange={rootStore.onNavStateChange} initialState={initialState} />}
            <SetTables ref={autoOpenRef} />
            <AppUpdate shouldPlayIntroVideo={hasInitialState && !isLoggedIn} onFinished={() => autoOpenRef.current && autoOpenRef.current.showTourneyAlerts() }/>
          </SafeAreaProvider>
        </RootStoreProvider>
      </ThemeProvider>
    )

  }, [isLoggedIn, canRender])

})

export default App
