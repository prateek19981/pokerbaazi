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
// @ts-ignore
import { LogBox } from 'react-native'
import { NavigationContainerRef } from '@react-navigation/native'
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from 'react-native-elements'
import {
  Device,
  initImages,
  initSounds,
  initVideo,
  setRootNavigation,
  Storage,
  useBackButtonHandler,
  useNavigationPersistence,
} from '@utils'
import { initFonts, initIcons, initTheme } from '@theme'
import { AppNavigator, canExit } from '@navigation'
import { initStore, RootStore, RootStoreProvider, useStores } from '@models'
import * as SplashScreen from 'expo-splash-screen'
import { AppUpdate } from '@screens'

// This puts screens in a native ViewController or Activity. If you want fully native
// stack navigation, use `createNativeStackNavigator` in place of `createStackNavigator`:
// https://github.com/kmagiera/react-native-screens#using-native-stack-navigator
import { enableScreens } from 'react-native-screens'
import * as SecureStore from 'expo-secure-store'
import { observer } from 'mobx-react-lite'
import { LobbyReconnectingLoader } from '@components'

enableScreens()

;(async () => await SplashScreen.preventAutoHideAsync().catch(() => {}))()

LogBox.ignoreLogs([
  'componentWillMount is deprecated',
  'componentWillReceiveProps is deprecated',
  'Require cycle:',
  'Require cycle are allowed,',
  'Cannot update a component from inside the function body of a different component.',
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
  const lobbyReconnectingLoaderRef = useRef(null)
  // const { AuthDetails } = rootStore || {}
  setRootNavigation(navigationRef)
  useBackButtonHandler(navigationRef, canExit)
  const store = useStores()

  const { initialNavigationState, onNavigationStateChange } = useNavigationPersistence(
    Storage,
    NAVIGATION_PERSISTENCE_KEY,
  )

  // Init #1: fonts, icons, theme and the root store
  useEffect(() => {
    (async () => {
      await initFonts()
      await initIcons()
      await initSounds()
      await initImages()
      await initVideo()
      await initTheme(setRootTheme)
      await initStore(setRootStore)
    })()
  }, [])

  // Init #2: thigs that depend on the root store
  useEffect(() => {
    lobbyReconnectingLoaderRef.current && lobbyReconnectingLoaderRef.current.setAnimationDuration(0)
    if (rootStore && rootStore.AuthDetails) {
      (async () => {
        await rootStore.AuthDetails.check()
        await rootStore.attachAppStateListener()
      })()
      return async () => {
        rootStore && await rootStore.detachAppStateListener()
      }
    }
    return undefined
  }, [rootStore])

  useEffect(() => {
    if (lobbyReconnectingLoaderRef.current) {
      if (store.isAppReady) {
        lobbyReconnectingLoaderRef.current.hide()
      } else {
        lobbyReconnectingLoaderRef.current.show()
      }
    }
  }, [store.isAppReady, lobbyReconnectingLoaderRef.current])

  // Before we show the app, we have to wait for our state to be ready.
  // In the meantime, don't render anything. This will be the background
  // color set in native by rootView's background color. You can replace
  // with your own loading component if you wish.

  if (!rootTheme || !rootStore || !rootStore.isSessionVerified) return null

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
            initialState={null}
            onStateChange={onNavigationStateChange}
          />
          <LobbyReconnectingLoader ref={lobbyReconnectingLoaderRef}/>
          <AppUpdate shouldPlayIntroVideo={!initialNavigationState} />
        </SafeAreaProvider>
      </RootStoreProvider>
    </ThemeProvider>
  )
})

export default App
