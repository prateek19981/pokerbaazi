import { StoreRef } from '@models'
import React, { JSX } from 'react'
import { TextStyle, ViewStyle } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import { createNavigationContainerRef, NavigationState, PartialState } from '@react-navigation/native'

import { TabBarBackground, TabBarIcon, TabBarLabel } from '@components'
import { TabItem } from '@constants'
import { fonts } from '@theme'

import { getBranchInstallParams, TRACK_EVENTS, trackCustomEventFirebase } from './track-events'
import { trackPokerSchoolEvent } from './poker-school-event'
import { AppHaptics, Logger } from './index'

type ScreenOptionsType = {
  tabBarTestID: string
  tabBarStyle: ViewStyle
  tabBarIcon: ({ focused }) => JSX.Element
  tabBarLabel: ({ focused }) => JSX.Element
  tabBarLabelPosition: string
  tabBarShowLabel: boolean
  tabBarBadge: number | string | null
  tabBarBadgeStyle: TextStyle
  tabBarBackground: () => JSX.Element
}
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

export const getTabOptions = (tabItem: TabItem, tabBarBadgeValue: number|null = null): ScreenOptionsType => ({
  tabBarTestID: `test-${tabItem.key}`,
  tabBarStyle: tabItem.label
    ? { position: 'absolute',  borderTopWidth: 0 }
    : { display: 'none',  borderTopWidth: 0 },
  tabBarIcon: ({ focused }) => <TabBarIcon focused={focused} tabItem={tabItem} />,
  tabBarLabel: ({ focused }) => <TabBarLabel focused={focused} tabItem={tabItem} />,
  tabBarLabelPosition: 'below-icon',
  tabBarShowLabel: true,
  tabBarBadge: tabBarBadgeValue || null,
  tabBarBadgeStyle: { fontSize: 12, fontFamily: fonts.regular },
  tabBarBackground: () => <TabBarBackground tabItem={tabItem} />
})

export const hideSplash = async (): Promise<void> => {
  try {
    await SplashScreen.hideAsync()
  } catch (error) {
    Logger.error(`Navigation::hideSplash - error: ${error}`, error)
  }
}

export const appOpenScript = async (): Promise<void> => {
  const installParams = await getBranchInstallParams()
  if (installParams['~channel']) {
    trackCustomEventFirebase(TRACK_EVENTS.TVC_CAMPAIGN, StoreRef.store?.AuthStore, {
      utm_source: installParams['~channel'] || '',
      utm_medium: installParams['~feature'] || '',
      utm_campaign: installParams['~campaign'] || ''
    })
    trackCustomEventFirebase(TRACK_EVENTS.CAMPAIGN_DETAILS, StoreRef.store?.AuthStore, {
      source: installParams['~channel'] || '',
      medium: installParams['~feature'] || '',
      campaign: installParams['~campaign'] || ''
    })
  }
}

export const schoolTabBarListeners = (screenName: string): { tabPress: () => void } => ({
  tabPress: (): void => {
    const eventData = { footerValue: screenName + '_clicked' }
    trackPokerSchoolEvent(TRACK_EVENTS.FOOTER_LIST, StoreRef.store?.AuthStore, eventData)
  }
})

export const mainTabBarListeners = ({ navigation, route }) => ({
  tabPress: (e) => {
    const state = navigation.getState()
    const currentRoute = state.routes[state.index].name

    if (currentRoute === route.name) {
      e.preventDefault()
    } else {
      AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    }
  }
})
