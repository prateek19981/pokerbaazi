import { StoreRef } from '@models'
import React, { useEffect, useRef } from 'react'
import { BackHandler } from 'react-native'
import RNBootSplash from 'react-native-bootsplash'
import { createNavigationContainerRef, NavigationContainerRef, NavigationState, PartialState } from '@react-navigation/native'

import { TabBarBackground, TabBarIcon, TabBarLabel } from '@components'
import { TabItem } from '@constants'
import { fonts } from '@theme'

import { getBranchInstallParams, TRACK_EVENTS, trackCustomEventFirebase } from './track-events'
import { trackPokerSchoolEvent } from './poker-school-event'
import { ErrorHandler } from '../services/error-handler'
import { AppHaptics } from './index'

export const RootNavigation = createNavigationContainerRef()

/**
 * Gets the current screen from any navigation state.
 */
export const getActiveRouteName = (state: NavigationState | PartialState<NavigationState> | undefined): string => {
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
export const useBackButtonHandler = (ref: React.RefObject<NavigationContainerRef<any>>, canExit: (routeName: string) => boolean): void => {
  const canExitRef = useRef(canExit)

  useEffect(() => {
    canExitRef.current = canExit
  }, [canExit])

  useEffect(() => {
    // We'll fire this when the back button is pressed on Android.
    const onBackPress = (): boolean => {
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
    return (): void => BackHandler.removeEventListener('hardwareBackPress', onBackPress)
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
    tabBarBadgeStyle: { fontSize: 12, fontFamily: fonts.regular },
    tabBarBackground: () => <TabBarBackground tabItem={tabItem} />
  } as any
}

export const hideSplash = (): void => {
  try {
    RNBootSplash.hide({ fade: true })
  } catch (error) {
    ErrorHandler.log(`Navigation::hideSplash - error: ${error}`)
  }
}

export const appOpenScript = async (): Promise<void> => {
  const installParams = await getBranchInstallParams()
  if (installParams['~channel']) {
    trackCustomEventFirebase(TRACK_EVENTS.TVC_CAMPAIGN, StoreRef.store.AuthStore, {
      utm_source: installParams['~channel'] || '',
      utm_medium: installParams['~feature'] || '',
      utm_campaign: installParams['~campaign'] || ''
    })
    trackCustomEventFirebase(TRACK_EVENTS.CAMPAIGN_DETAILS, StoreRef.store.AuthStore, {
      source: installParams['~channel'] || '',
      medium: installParams['~feature'] || '',
      campaign: installParams['~campaign'] || ''
    })
  }
}

export const schoolTabBarListeners = (screenName: string): {tabPress: () => void} => ({
  tabPress: (): void => {
    const eventData = { footerValue: screenName + '_clicked' }
    trackPokerSchoolEvent(TRACK_EVENTS.FOOTER_LIST, StoreRef.store.AuthStore, eventData)
  }
})

export const mainTabBarListeners = (): {tabPress: () => void} => ({
  tabPress: (): void => {
    AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }
})
