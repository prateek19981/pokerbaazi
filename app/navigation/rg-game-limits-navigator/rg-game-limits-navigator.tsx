import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import React from 'react'
import { TextStyle } from 'react-native'

import { colors, fonts, useTheme } from '@theme'
import { Device } from '@utils'

import { CustomText } from '@components'
import { TABS_MIN_WIDTH } from '@constants'
import { RgCashGameLimit } from '../../screens/rg-game-limits/components/cash-limit/cash-limit'
import { RgOFPGameLimit } from '../../screens/rg-game-limits/components/ofc-limit/ofc-limit'
import { makeTopTabBarScreenOptions, TAB_BAR_DEFAULT_HEIGHT } from '../navigator-styles/navigator-styles'

const Tab = createMaterialTopTabNavigator()
const tabsVisibleInFirstView = 2

const tabs: {name: string; component: React.FC}[] = [
  { name: 'Cash Game Limit', component: RgCashGameLimit },
  { name: 'OFP Game Limit', component: RgOFPGameLimit }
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

export const RgGameLimitsTopNavigator: React.FC = () => {
  const { isDark } = useTheme()

  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, tabsVisibleInFirstView, TAB_BAR_DEFAULT_HEIGHT)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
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
