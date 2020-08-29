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
import { YellowBox, View, TextInput, AppState } from 'react-native'
import { NavigationContainerRef } from '@react-navigation/native'
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from 'react-native-elements'
import { initFonts, initIcons, initTheme } from '@theme'
import { AppNavigator, canExit } from '@navigation'
import { setRootNavigation, Storage, Device, useBackButtonHandler, useNavigationPersistence } from '@utils'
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
import { LobbyReconnectingLoader } from '@components'

enableScreens()
;(async () => await SplashScreen.preventAutoHideAsync())()

// let preventAutoHideResult = ''
//
// ;(async () => {
//   preventAutoHideResult += 'B'
//   const result = await SplashScreen.preventAutoHideAsync()
//   preventAutoHideResult += 'E' + (result ? '1' : '0')
// })()
//
// try {
//   SplashScreen.preventAutoHideAsync()
//     .then((arg) => { preventAutoHideResult += 'THEN: ' + JSON.stringify(arg) })
//     .catch((err) => { preventAutoHideResult += 'CATCH: ' + JSON.stringify(err) })
// } catch (err) {
//   preventAutoHideResult += 'ERROR: ' + JSON.stringify(err)
// }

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

  setRootNavigation(navigationRef)
  useBackButtonHandler(navigationRef, canExit)

  const { initialNavigationState, onNavigationStateChange } = useNavigationPersistence(
    Storage,
    NAVIGATION_PERSISTENCE_KEY,
  )

  const appState = useRef(AppState.currentState)

  const _handleAppStateChange = async nextAppState => {
    const rootStore = (await setupRootStore(setRootStore)) as RootStore

    if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
      const connectionState = rootStore.lobbyConnector.getSocketConnectionState()
      if (!connectionState) {
        rootStore.setAppState(true)
        const lobbySocket = await rootStore.lobbyConnector.getSocket()
        Array.from(rootStore.GameTables.keys()).map(async ele => {
          const tableSocket = await rootStore.GameTables.get(ele).tableConnector.getSocket()
          if (!tableSocket.connected) console.error('No connection for table: ', ele)
        })
        if (lobbySocket.connected) {
          rootStore.setAppState(false)
        } else {
          console.warn('No connection')
        }
      }
    }

    appState.current = nextAppState
  }

  // Init #1: fonts, icons, theme and the root store
  useEffect(() => {
    ;(async () => {
      await initFonts()
      await initIcons()
      await initTheme(setRootTheme)
      await setupRootStore(setRootStore)
    })()
    AppState.addEventListener('change', _handleAppStateChange)

    return () => {
      AppState.removeEventListener('change', _handleAppStateChange)
    }
  }, [])

  // Init #2: thigs that depend on the root store
  useEffect(() => {
    if (rootStore) {
      rootStore.checkSession()
    }
  }, [rootStore])

  // Before we show the app, we have to wait for our state to be ready.
  // In the meantime, don't render anything. This will be the background
  // color set in native by rootView's background color. You can replace
  // with your own loading component if you wish.
  if (!rootTheme || !rootStore || !rootStore.isSessionVerified) return null

  // if (!rootTheme || !rootStore || !rootStore.isSessionVerified) {
  //   const red = '#FF0000'
  //   const white = '#FFFFFF'
  //   return (
  //     <View style={{ width: '100%', height: '100%', backgroundColor: red, alignItems: 'center', justifyContent: 'center' }}>
  //       <TextInput
  //         style={{ width: '100%', height: '100%', fontSize: 32, color: white }}
  //         value={(rootTheme ? 'Y' : 'N') + (rootStore ? 'Y' : 'N') + (rootStore && rootStore.isSessionVerified ? 'Y' : 'N') + (preventAutoHideResult)}
  //       />
  //     </View>
  //   )
  // }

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
          <LobbyReconnectingLoader visible={rootStore.appState} />
          <AppUpdate />
        </SafeAreaProvider>
      </RootStoreProvider>
    </ThemeProvider>
  )
})

export default App
