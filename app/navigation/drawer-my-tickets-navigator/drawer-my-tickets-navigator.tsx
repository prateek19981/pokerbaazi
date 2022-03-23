import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { Device } from '@utils'
import { useTheme } from '@theme'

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

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{
        backgroundColor: colors.screenBackgroundColorLow
      }}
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
