import React, { useEffect, useRef } from 'react'
import { BackHandler } from 'react-native'
import RNBootSplash from 'react-native-bootsplash'
import { NavigationContainerRef, NavigationState, PartialState } from '@react-navigation/native'

import { TabBarBackground, TabBarIcon, TabBarLabel } from '@components'
import { TabItem } from '@constants'

import { getBranchInstallParams, TRACK_EVENTS, trackCustomEventFirebase } from './track-events'
import { trackPokerSchoolEvent } from './poker-school-event'
import { ErrorHandler } from '../services/error-handler'
import { AppHaptics } from './index'

export const RootNavigation = {
  navigate: (name: string, params?: any) => ({ name, params }),
  dispatch: (action: any) => ({ action }),
  goBack: () => null,
  resetRoot: (state?: PartialState<NavigationState> | NavigationState) => ({ state }),
  getRootState: () => { return {} as any },
}

export const setRootNavigation = (ref: React.RefObject<NavigationContainerRef<any>>) => {
  for (const method in RootNavigation) {
    RootNavigation[method] = (...args: any) => {
      if (ref.current) {
        return ref.current[method](...args)
      }
    }
  }
}

/**
 * Gets the current screen from any navigation state.
 */
export function getActiveRouteName(state: NavigationState | PartialState<NavigationState> | undefined): string {
  if (!state || typeof state.index !== 'number') {
    return 'Unknown'
  }

  const route = state.routes[state.index]

  // Found the active route -- return the name
  if (!route.state) return route.name

  // Recursive call to deal with nested routers
  return getActiveRouteName(route.state)
}

/**
 * Hook that handles Android back button presses and forwards those on to
 * the navigation or allows exiting the app.
 */
export function useBackButtonHandler(
  ref: React.RefObject<NavigationContainerRef<any>>,
  canExit: (routeName: string) => boolean,
) {
  const canExitRef = useRef(canExit)

  useEffect(() => {
    canExitRef.current = canExit
  }, [canExit])

  useEffect(() => {
    // We'll fire this when the back button is pressed on Android.
    const onBackPress = () => {
      const navigation = ref.current

      if (navigation === null) {
        return false
      }

      // grab the current route
      const routeName = getActiveRouteName(navigation?.getRootState())

      // are we allowed to exit?
      if (canExitRef.current(routeName)) {
        // let the system know we've not handled this event
        return false
      }

      // we can't exit, so let's turn this into a back action
      if (navigation?.canGoBack()) {
        navigation.goBack()

        return true
      }

      return false
    }

    // Subscribe when we come to life
    BackHandler.addEventListener('hardwareBackPress', onBackPress)

    // Unsubscribe when we're done
    return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress)
  }, [ref])
}

export const getTabOptions = (tabItem: TabItem, tabBarBadgeValue: number|null = null) => {

  const tabBarStyle = tabItem.label ? { position: 'absolute' } : { display: 'none' }

  return {
    tabBarTestID: `test-${tabItem.key}`,
    tabBarStyle,
    tabBarIcon: ({ focused }) => <TabBarIcon focused={focused} tabItem={tabItem} />,
    tabBarLabel: ({ focused }) => <TabBarLabel focused={focused} tabItem={tabItem} />,
    tabBarLabelPosition: 'below-icon',
    tabBarShowLabel: true,
    tabBarBadge: tabBarBadgeValue,
    tabBarBackground: () => <TabBarBackground tabItem={tabItem} />,
  } as any
}

export const hideSplash = () => {
  try {
    RNBootSplash.hide({ fade: true })
  } catch (error) {
    ErrorHandler.log(`Navigation::hideSplash - error: ${error}`)
  }
}

export const appOpenScript = async (authStore) => {
  const installParams = await getBranchInstallParams()
  if (installParams['~channel']) {
    trackCustomEventFirebase(TRACK_EVENTS.TVC_CAMPAIGN, authStore, {
      utm_source: installParams['~channel'] || '',
      utm_medium: installParams['~feature'] || '',
      utm_campaign: installParams['~campaign'] || '',
    })
    trackCustomEventFirebase(TRACK_EVENTS.CAMPAIGN_DETAILS, authStore, {
      source: installParams['~channel'] || '',
      medium: installParams['~feature'] || '',
      campaign: installParams['~campaign'] || '',
    })
  }
}

export const schoolTabBarListeners = (screenName: string, authStore: any) => ({
  tabPress: () => {
    const eventData = { footerValue: screenName + '_clicked' }
    trackPokerSchoolEvent(TRACK_EVENTS.FOOTER_LIST, authStore, eventData)
  },
})

export const mainTabBarListeners = () => ({
  tabPress: () => {
    AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }
})
