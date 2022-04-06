import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { CashGames } from '../../screens/lobby-game-profile/components/cash-games/cash-games'
import { Tournaments } from '../../screens/lobby-game-profile/components/tournaments/tournaments'
import { Career } from '../../screens/lobby-game-profile/components/career/career'
import { makeMyCareerTopTabBarScreenOptions } from './my-career-top-tab-navigation-bar-styles'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'Cash Games', component: CashGames },
  { name: 'Tournaments', component: Tournaments },
  { name: 'Career ', component: Career }
]

export const DrawerMyCareerTopNavigator = () => {
  const topTabBarScreenOptions = makeMyCareerTopTabBarScreenOptions(true, 3)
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
