import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { CashGames } from '../../screens/drawer-my-career/components/cash-games/cash-games'
import { Tournaments } from '../../screens/drawer-my-career/components/tournaments/tournaments'
import { useTheme } from '@theme'
import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'CASH GAMES', component: CashGames },
  { name: 'TOURNAMENTS', component: Tournaments }
]

export const DrawerMyCareerTopNavigator = () => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2)
  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
    >
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} {...tab} />
      ))}
    </Tab.Navigator>
  )
}
