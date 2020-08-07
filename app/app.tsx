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
import { YellowBox } from 'react-native'
import { NavigationContainerRef } from '@react-navigation/native'
import { initialWindowSafeAreaInsets, SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from 'react-native-elements'
import { initFonts, initIcons, initTheme } from './theme'
import { canExit, RootNavigator, LoginNavigator } from './navigation'
import { Storage, setRootNavigation, useBackButtonHandler, useNavigationPersistence } from './utils'
import { RootStore, RootStoreProvider, setupRootStore } from './models'
import * as SplashScreen from 'expo-splash-screen'
import { IntroScreen } from './screens'

// import { loadSounds } from './utils/audio-player'
// import sounds from './stories/audio-player/assets/sounds'

// This puts screens in a native ViewController or Activity. If you want fully native
// stack navigation, use `createNativeStackNavigator` in place of `createStackNavigator`:
// https://github.com/kmagiera/react-native-screens#using-native-stack-navigator
import { enableScreens } from 'react-native-screens'
import * as SecureStore from 'expo-secure-store'
import { observer } from 'mobx-react-lite'

enableScreens()

YellowBox.ignoreWarnings([
  'componentWillMount is deprecated',
  'componentWillReceiveProps is deprecated',
  'Require cycle:',
])

export const NAVIGATION_PERSISTENCE_KEY = 'NAVIGATION_STATE'

export const USER_SESSION_ID = 'USER_SESSION_ID'
export const USER_ID = 'USER_ID'

export const getItemAsync = async (
  key: string,
  options?: SecureStore.SecureStoreOptions,
): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync(key, options)
  } catch {
    return null
  }
}

/**
 * This is the root component of our app.
 */
const App: React.FunctionComponent<{}> = observer(() => {
  const navigationRef = useRef<NavigationContainerRef>()
  const [rootStore, setRootStore] = useState<RootStore | undefined>(undefined)
  const [rootTheme, setRootTheme] = useState(null)
  const [hideIntro, setHideIntro] = useState(false)
  const [hideIntroScreen, setHideIntroScreen] = useState(false)
  setRootNavigation(navigationRef)
  useBackButtonHandler(navigationRef, canExit)

  const { initialNavigationState, onNavigationStateChange } = useNavigationPersistence(
    Storage,
    NAVIGATION_PERSISTENCE_KEY,
  )

  // Kick off initial async loading actions, like loading fonts and RootStore
  useEffect(() => {
    ;(async () => {
      await SplashScreen.preventAutoHideAsync()
      // await loadSounds(sounds)
      await initFonts()
      await initIcons()
      await initTheme(setRootTheme)
      await setupRootStore(setRootStore)
    })()
  }, [])

  useEffect(() => {
    if (rootStore) {
      rootStore.validateSessionId().catch(error => console.log(error))
    }
  }, [rootStore])

  useEffect(() => {
    if (rootStore && rootStore.isSessionVerified) {
      setHideIntroScreen(true)
    }
  }, [rootStore && rootStore.isSessionVerified])

  //
  // Before we show the app, we have to wait for our state to be ready.
  // In the meantime, don't render anything. This will be the background
  // color set in native by rootView's background color. You can replace
  // with your own loading component if you wish.
  if (!rootStore || !rootTheme) return null

  // Otherwise, we're ready to render the app
  return (
    <ThemeProvider theme={rootTheme}>
      <RootStoreProvider value={rootStore}>
        <SafeAreaProvider initialSafeAreaInsets={initialWindowSafeAreaInsets}>
          {rootStore.isLoggedIn ? (
            <RootNavigator
              ref={navigationRef}
              initialState={initialNavigationState}
              onStateChange={onNavigationStateChange}
            />
          ) : rootStore.isSessionVerified ? (
            <LoginNavigator />
          ) : null}
          {hideIntro || (
            <IntroScreen canBeHidden={hideIntroScreen} onFinished={() => setHideIntro(true)} />
          )}
        </SafeAreaProvider>
      </RootStoreProvider>
    </ThemeProvider>
  )
})

export default App
