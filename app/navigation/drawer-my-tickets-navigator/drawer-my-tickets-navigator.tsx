import React from 'react'
import { Text } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { Device } from '@utils'
import { colors, fonts, useTheme } from '@theme'
import { config } from '@config'

import { TabCurrentTickets } from '../../screens/drawer-my-tickets/components/tab-current-tickets/tab-current-tickets'
import { TabPastTickets } from '../../screens/drawer-my-tickets/components/tab-past-tickets/tab-past-tickets'

import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'

const Tab = createMaterialTopTabNavigator()

export interface DrawerMyTicketsTopNavigatorProps {
}

const tabs: any[] = [
  { name: 'CURRENT TICKETS', component: TabCurrentTickets },
  { name: 'PAST TICKETS', component: TabPastTickets }
]

export const DrawerMyTicketsTopNavigator: React.FunctionComponent<DrawerMyTicketsTopNavigatorProps> = () => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2)

  const width = Device.screenWidth

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: width, height: 100 }}
    >
      {tabs.map(route => (
        <Tab.Screen
          name={route.name}
          key={route.name}
          component={route.component}
        />
      ))}
    </Tab.Navigator>
  )
}
