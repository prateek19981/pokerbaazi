/**
 * Welcome to the main entry point of the app. In this file, we'll
 * be kicking off our app or storybook.
 *
 * Most of this file is boilerplate and you shouldn't need to modify
 * it very often. But take some time to look through and understand
 * what is going on here.
 *
 * The app navigation resides in ./app/navigation, so head over there
 * if you're interested in adding screens and navigators.
 */
import './i18n'
import React, { useEffect, useRef, useState } from 'react'
import { AppState, YellowBox } from 'react-native'
import { NavigationContainerRef } from '@react-navigation/native'
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from 'react-native-elements'
import { Device, initSounds, setRootNavigation, Storage, useBackButtonHandler, useNavigationPersistence } from '@utils'
import { initFonts, initIcons, initTheme } from '@theme'
import { AppNavigator, canExit } from '@navigation'
import { RootStore, RootStoreProvider, setupRootStore } from '@models'
import * as SplashScreen from 'expo-splash-screen'
import { AppUpdate } from '@screens'

// See: https://github.com/mobxjs/mobx-react-lite/#observer-batching
import 'mobx-react-lite/batchingForReactNative'

// This puts screens in a native ViewController or Activity. If you want fully native
// stack navigation, use `createNativeStackNavigator` in place of `createStackNavigator`:
// https://github.com/kmagiera/react-native-screens#using-native-stack-navigator
import { enableScreens } from 'react-native-screens'
import * as SecureStore from 'expo-secure-store'
import { observer } from 'mobx-react-lite'

enableScreens()
;(async () => await SplashScreen.preventAutoHideAsync())()

YellowBox.ignoreWarnings([
  'componentWillMount is deprecated',
  'componentWillReceiveProps is deprecated',
  'Require cycle:',
  'Require cycle are allowed,',
])

export const NAVIGATION_PERSISTENCE_KEY = 'NAVIGATION_STATE'

export const USER_SESSION_ID = 'USER_SESSION_ID'
export const USER_ID = 'USER_ID'

export const getItemAsync = async (key: string, options?: SecureStore.SecureStoreOptions): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync(key, options)
  } catch {
    return null
  }
}

/**
 * This is the root component of our app.
 */
const App: React.FunctionComponent = observer(() => {
  const navigationRef = useRef<NavigationContainerRef>()
  const [rootStore, setRootStore] = useState<RootStore | undefined>(undefined)
  const [rootTheme, setRootTheme] = useState(null)
  const { AuthDetails } = rootStore || {}
  setRootNavigation(navigationRef)
  useBackButtonHandler(navigationRef, canExit)

  const { initialNavigationState, onNavigationStateChange } = useNavigationPersistence(
    Storage,
    NAVIGATION_PERSISTENCE_KEY,
  )

  const appState = useRef(AppState.currentState)

  // TODO: Sourav, you keep writing business logic everywhere, but the place it should live.
  // What should I say/do to stop you from doing this? -- Sergey

  const _handleAppStateChange = async nextAppState => {
    const { AuthDetails } = (await setupRootStore(setRootStore)) as RootStore
    if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
      AuthDetails.setAppLoaded(false)
      const lobbySocket = await rootStore.env.lobbyConnector.getSocket()
      if (lobbySocket.connected) {
        AuthDetails.setAppLoaded(true)
        // Array.from(rootStore.PokerTableMain.OpenTables.keys()).map(async ele => {
        //   const table = rootStore.PokerTableMain.OpenTables.get(ele)
        //   table.setConnected(false)
        //   const tableSocket = await table.tableConnector.getSocket()
        //   if (tableSocket.connected) {
        //     table.setConnected(true)
        //   } else {
        //     console.warn('Unable to connect socket for game table')
        //   }
        // })
      } else {
        console.warn('No connection')
      }
    } else if (nextAppState.match(/inactive|background/)) {
      AuthDetails.setAppLoaded(false)
    }

    appState.current = nextAppState
  }

  // Init #1: fonts, icons, theme and the root store
  useEffect(() => {
    (async () => {
      await initFonts()
      await initIcons()
      await initSounds()
      await initTheme(setRootTheme)
      await setupRootStore(setRootStore)
    })()

    // TODO: Respect the notation of init methods - check methods above
    // TODO: Move that into the next useEffect, which is specifically dedicated to rootStore.
    AppState.addEventListener('change', _handleAppStateChange)

    return () => {
      AppState.removeEventListener('change', _handleAppStateChange)
    }
  }, [])

  // Init #2: thigs that depend on the root store
  useEffect(() => {
    if (AuthDetails) {
      AuthDetails.checkSession()
    }
  }, [AuthDetails])

  // Before we show the app, we have to wait for our state to be ready.
  // In the meantime, don't render anything. This will be the background
  // color set in native by rootView's background color. You can replace
  // with your own loading component if you wish.
  if (!rootTheme || !AuthDetails || !AuthDetails.isSessionVerified) return null

  // On Android we use immersive mode, where action bar won't show. Veriable
  // initialWindowMetrics knows nothing about immersive mode and still thinks
  // action bar is there. So, we help it improve.
  if (Device.isAndroid) initialWindowMetrics.insets.bottom = 0

  // Otherwise, we're ready to render the app
  // noinspection RequiredAttributes
  return (
    <ThemeProvider theme={rootTheme}>
      <RootStoreProvider value={rootStore}>
        <SafeAreaProvider initialSafeAreaInsets={initialWindowMetrics.insets}>
          <AppNavigator
            ref={navigationRef}
            initialState={initialNavigationState}
            onStateChange={onNavigationStateChange}
          />
          {/* <LobbyReconnectingLoader visible={!rootStore.isAppReady}/> */}
          <AppUpdate />
        </SafeAreaProvider>
      </RootStoreProvider>
    </ThemeProvider>
  )
})

export default App
