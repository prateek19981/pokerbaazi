import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import React from 'react'
import { TextStyle } from 'react-native'

import { colors, fonts, useTheme } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { CustomText } from '@components'
import { TABS_MIN_WIDTH } from '@constants'
import { PTActiveTargetsList } from '../../screens/personalised-target-v2/components/pt-active-targets'
import { PTCompletedTargetsList } from '../../screens/personalised-target-v2/components/pt-completed-targets'
import { makeTopTabBarScreenOptions, TAB_BAR_DEFAULT_HEIGHT } from '../navigator-styles/navigator-styles'
import { StoreRef } from '@models'

const Tab = createMaterialTopTabNavigator()
const tabsVisibleInFirstView = 2

export enum PT_HOME_TAB_TYPES {
  ACTIVE = 'Active',
  COMPLETED = 'Completed'
}

const tabs: {name: string; component: React.FC}[] = [
  { name: PT_HOME_TAB_TYPES.ACTIVE, component: PTActiveTargetsList },
  { name: PT_HOME_TAB_TYPES.COMPLETED, component: PTCompletedTargetsList }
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

export const PTHomeTopNavigator: React.FC = () => {
  const { isDark } = useTheme()

  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, tabsVisibleInFirstView, TAB_BAR_DEFAULT_HEIGHT)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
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
