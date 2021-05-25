import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { CashGames } from '../../screens/drawer-my-career/components/cash-games/cash-games'
import { Tournaments } from '../../screens/drawer-my-career/components/tournaments/tournaments'
import { styles } from './drawer-my-career-navigator.styles'
import { colors } from '@theme'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'CASH GAMES', component: CashGames },
  { name: 'TOURNAMENTS', component: Tournaments }
]

export const DrawerMyCareerTopNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        lazy: true,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarActiveTintColor: colors.palette.blue04,
        tabBarInactiveTintColor: colors.palette.grey9E,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarPressColor: colors.palette.transparent,
        tabBarBounces: true,
        tabBarScrollEnabled: true,
        tabBarItemStyle: styles.TabBarContentContainerStyle
      }}
    >
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} {...tab} />
      ))}
    </Tab.Navigator>
  )
}
