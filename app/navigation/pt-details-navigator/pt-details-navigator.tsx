import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import React from 'react'
import { TextStyle } from 'react-native'

import { colors, fonts, useTheme } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { CustomText } from '@components'
import { TABS_MIN_WIDTH } from '@constants'
import { PTClaimedRewardDetails } from '../../screens/personalised-target-details-v2/components/pt-claimed-reward-details'
import { PTRewardDetails } from '../../screens/personalised-target-details-v2/components/pt-reward-details'
import { makeTopTabBarScreenOptions, TAB_BAR_DEFAULT_HEIGHT } from '../navigator-styles/navigator-styles'
import { StoreRef } from '@models'

const Tab = createMaterialTopTabNavigator()
const tabsVisibleInFirstView = 2

export enum PT_DETAILS_TAB_TYPES {
  ALL_REWARDS = 'All Rewards',
  CLAIMED_REWARDS = 'Claimed Rewards'

}

const tabs: {name: string; component: React.FC}[] = [
  { name: PT_DETAILS_TAB_TYPES.ALL_REWARDS, component: PTRewardDetails },
  { name: PT_DETAILS_TAB_TYPES.CLAIMED_REWARDS, component: PTClaimedRewardDetails }
]

const tabBarLabelStyle = {
  fontSize: 14,
  fontFamily: fonts.semibold,
  justifyContent: 'center',
  alignItems: 'center',
  textTransform: 'none',
  width: Math.max(Device.screenWidth / tabsVisibleInFirstView, TABS_MIN_WIDTH),
  position: 'relative',
  textAlign: 'center'
} as TextStyle

const inactiveTabBarLabelStyle = {
  fontFamily: fonts.regular
} as TextStyle

export const PTDetailsTopNavigator: React.FC<{ activeTab?: PT_DETAILS_TAB_TYPES }> = (props) => {
  const { isDark } = useTheme()

  const { activeTab = PT_DETAILS_TAB_TYPES.ALL_REWARDS} = props || {}

  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, tabsVisibleInFirstView, TAB_BAR_DEFAULT_HEIGHT)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
      initialRouteName={activeTab}
      screenListeners={({ route }) => ({
        tabPress: () => {
          trackEventCleverTap(TRACK_EVENTS.PT_LISTING_TAB_CLICKED, StoreRef.store?.AuthStore, {
            tabs: route.name
          })
        }
      })}
    >
      {tabs.map((tab) => (<Tab.Screen
        key={tab.name}
        {...tab}
        options={{
          tabBarLabel: ({ focused }) => <CustomText style={[tabBarLabelStyle, !focused && inactiveTabBarLabelStyle]}>{tab.name}</CustomText>
        }}
      />))}
    </Tab.Navigator>
  )
}
