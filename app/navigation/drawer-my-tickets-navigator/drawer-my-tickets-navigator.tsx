import React from 'react'
import { Text } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { config } from '@config'

import { TabCurrentTickets } from '../../screens/drawer-my-tickets/components/tab-current-tickets/tab-current-tickets'
import { TabPastTickets } from '../../screens/drawer-my-tickets/components/tab-past-tickets/tab-past-tickets'

import { styles } from './drawer-my-tickets-navigator.styles'

const Tab = createMaterialTopTabNavigator()

export interface DrawerMyTicketsTopNavigatorProps {
}

const tabs: any[] = [
  { name: 'CURRENT TICKETS', component: TabCurrentTickets },
  { name: 'PAST TICKETS', component: TabPastTickets }
]

export const DrawerMyTicketsTopNavigator: React.FunctionComponent<DrawerMyTicketsTopNavigatorProps> = () => {
  const width = Device.screenWidth

  const getTextStyle = (focused) => ({
    fontFamily: focused ? fonts.medium : fonts.regular,
    opacity: focused ? 1 : 0.5
  })

  return (
    <Tab.Navigator
      screenOptions={{
        lazy: true,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarStyle: styles.TabBarStyle,
        tabBarActiveTintColor: colors.palette.blue67,
        tabBarInactiveTintColor: colors.palette.grey71,
        tabBarLabelStyle: styles.TextStyle,
        tabBarPressColor: colors.palette.transparent,
        tabBarPressOpacity: config.BUTTON_ACTIVE_OPACITY,
      }}
      initialLayout={{ width: width, height: 100 }}
    >
      {tabs.map(route => (
        <Tab.Screen
          name={route.name}
          key={route.name}
          component={route.component}
          options={{ tabBarLabel: ({ focused }) => <Text style={[styles.TextStyle, getTextStyle(focused)]}>{route.name}</Text> }}
        />
      ))}
    </Tab.Navigator>
  )
}
