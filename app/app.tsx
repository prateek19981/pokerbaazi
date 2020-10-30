import './i18n'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AppState, AppStateStatus, LogBox } from 'react-native'
import { NavigationContainerRef } from '@react-navigation/native'
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from 'react-native-elements'
import { enableScreens } from 'react-native-screens'
import { observer } from 'mobx-react-lite'
import * as SplashScreen from 'expo-splash-screen'
import * as SecureStore from 'expo-secure-store'
import { Device, Storage, initImages, initSounds, initVideo, setRootNavigation, useBackButtonHandler } from '@utils'
import { initFonts, initIcons, initTheme } from '@theme'
import { AppNavigator, canExit, GuestNavigator } from '@navigation'
import { AppUpdate, AutoLoadPokerTable } from '@screens'
import { RootStoreProvider, RootStore, initStore, useStores } from '@models'
import config from '@config'
import { flow } from 'mobx-state-tree'

enableScreens()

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

  setRootNavigation(appNavRef)
  useBackButtonHandler(appNavRef, canExit)

  const appStateListener = useCallback(async (nextAppState: AppStateStatus) => {

    const appState = appStateRef.current

    if (appState !== 'active' && nextAppState === 'active') {
      await rootStore.AuthDetails.check()
    }

    if (appState === 'active' && nextAppState !== 'active') {
      await rootStore.AuthDetails.reset()
    }

    appStateRef.current = nextAppState

  }, [])

  useEffect(() => {

    AppState.addEventListener('change', appStateListener)

    ;(async () => {

      await initFonts()
      await initIcons()
      await initSounds()
      await initImages()
      await initVideo()

      rootTheme = rootThemeRef.current = await initTheme()
      rootStore = rootStoreRef.current = await initStore()

      await rootStore.AuthDetails.check()

      setCanRender(true) // Go!

    })()

    return () => { // Hmm, is this ever getting called?!
      AppState.removeEventListener('change', appStateListener)
    }

  }, [])

  // Before we show the app, we have to wait for our state to be ready.
  // In the meantime, don't render anything. This will be the background
  // color set in native by rootView's background color. You can replace
  // with your own loading component if you wish.
  if (!canRender) return null

  // Here we takeout the initial navigation state from root store and an action to perform
  // when our app navigation state changes and store it in storage.
  // const { onNavStateChange, initialNavState } = rootStore

  // On Android we use immersive mode, where action bar won't show. Veriable
  // initialWindowMetrics knows nothing about immersive mode and still thinks
  // action bar is there. So, we help it improve.
  if (Device.isAndroid) initialWindowMetrics.insets.bottom = 0

  // Get initial navigation state from AsyncStorage.
  let initialState = rootStore.initialNavState()

  // Whether to play intro video
  const hasInitialState = !initialState

  // We ignore initialState when player is sitting at at least one table.
  // Then we open tables player is sitting at, in app-navigator.tsx:
  if (rootStore.isPlayingTable) initialState = null

  // We also ignore initialState in production, to precisely control app
  // loading and initialization process. Maybe, we could reuse navigation
  // persistence mechanism later in prod too.
  if (!config.IS_DEV) initialState = null

  // Otherwise, we're ready to render the app.
  // noinspection RequiredAttributes
  const isLoggedIn = rootStore.AuthDetails.isLoggedIn

  return (
    <ThemeProvider theme={rootTheme}>
      <RootStoreProvider value={rootStore}>
        <SafeAreaProvider initialSafeAreaInsets={initialWindowMetrics.insets}>
          {isLoggedIn
            ? <AppNavigator ref={appNavRef} onStateChange={rootStore.onNavStateChange} initialState={initialState} />
            : <GuestNavigator ref={appNavRef} onStateChange={rootStore.onNavStateChange} initialState={initialState} />}
          <AutoLoadPokerTable ref={autoOpenRef} />
          <AppUpdate shouldPlayIntroVideo={hasInitialState && !isLoggedIn} onFinished={() => autoOpenRef.current && autoOpenRef.current.showTourneyAlerts() }/>
        </SafeAreaProvider>
      </RootStoreProvider>
    </ThemeProvider>
  )
})

export default App
