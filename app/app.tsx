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
} from '@utils'
import { initFonts, initIcons, initTheme } from '@theme'
import { AppNavigator, canExit, GuestNavigator } from '@navigation'
import { initStore, RootStore, RootStoreProvider, useStores } from '@models'
import * as SplashScreen from 'expo-splash-screen'
import { AppUpdate, AutoLoadPokerTable } from '@screens'
import config from '@config'

// This puts screens in a native ViewController or Activity. If you want fully native
// stack navigation, use `createNativeStackNavigator` in place of `createStackNavigator`:
// https://github.com/kmagiera/react-native-screens#using-native-stack-navigator
import { enableScreens } from 'react-native-screens'
import * as SecureStore from 'expo-secure-store'
import { observer } from 'mobx-react-lite'

enableScreens()

;(async () => await SplashScreen.preventAutoHideAsync().catch(() => {}))()

LogBox.ignoreLogs([
  'componentWillMount is deprecated',
  'componentWillReceiveProps is deprecated',
  'Require cycle:',
  'Require cycle are allowed,',
  'Cannot update a component from inside the function body of a different component.',
])

export const NAV_PERSISTENCE_KEY = 'NAVIGATION_STATE'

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

  // After React Suspense stable release, we should update to it.
  // Read more: https://reactjs.org/docs/concurrent-mode-suspense.html
  const [canRender, setCanRender] = useState(false)
  const [isSplashScreenVisible, setSplashScreenVisible] = useState(false)

  const appNavRef = useRef<NavigationContainerRef>()
  const rootStoreRef = useRef<RootStore>(null)
  const rootThemeRef = useRef<any>(null)

  let rootStore = rootStoreRef.current
  let rootTheme = rootThemeRef.current

  const setSplashScreenStatus = useRef(() => {
    setSplashScreenVisible(true)
  }).current

  setRootNavigation(appNavRef)
  useBackButtonHandler(appNavRef, canExit)

  useEffect(() => {

    (async () => {

      await initFonts()
      await initIcons()
      await initSounds()
      await initImages()
      await initVideo()

      rootTheme = rootThemeRef.current = await initTheme()
      rootStore = rootStoreRef.current = await initStore()

      await rootStore.AuthDetails.check()
      await rootStore.attachAppStateListener()

      setCanRender(true) // Go!

    })()

    return async () => {
      console.log('Unmounting app')
      rootStore && await rootStore.detachAppStateListener()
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
          <AppUpdate shouldPlayIntroVideo={hasInitialState && !isLoggedIn} setSplashScreenStatus={setSplashScreenStatus}/>
          {isLoggedIn && isSplashScreenVisible && <AutoLoadPokerTable getNavigation={() => appNavRef.current} />}
        </SafeAreaProvider>
      </RootStoreProvider>
    </ThemeProvider>
  )
})

export default App
