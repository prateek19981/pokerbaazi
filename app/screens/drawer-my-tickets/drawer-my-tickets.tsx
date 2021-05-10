import * as React from 'react'
import { View, Text } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { ScreenHeader } from '@components'
import { styles } from './drawer-my-tickets.styles'
import { Device } from '@utils'
import { TabCurrentTickets } from './components/tab-current-tickets/tab-current-tickets'
import { TabPastTickets } from './components/tab-past-tickets/tab-past-tickets'
import { colors, fonts } from '@theme'

const Tab = createMaterialTopTabNavigator()

export interface DrawerMyTicketsProps {
}

const routes = [
  {
    name: 'CURRENT TICKETS',
    component: TabCurrentTickets
  },
  {
    name: 'PAST TICKETS',
    component: TabPastTickets
  }
]

export const DrawerMyTickets: React.FunctionComponent<DrawerMyTicketsProps> = props => {
  const width = Device.screenWidth

  const getTextStyle = (focused) => ({
    fontFamily: focused ? fonts.medium : fonts.regular,
    opacity: focused ? 1 : 0.5
  })

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'My Tickets'}
      />
      <Tab.Navigator
        screenOptions={{
          lazy: true,
          tabBarIndicatorStyle: styles.IndicatorStyle,
          tabBarStyle: styles.TabBarStyle,
          tabBarActiveTintColor: colors.palette.blue67,
          tabBarInactiveTintColor: colors.palette.grey71,
          tabBarLabelStyle: styles.TextStyle,
          tabBarPressColor: colors.palette.transparent,
          tabBarPressOpacity: 0.6,
        }}
        initialLayout={{ width: width, height: 100 }}
      >
        {routes.map(route => (
          <Tab.Screen
            name={route.name}
            key={route.name}
            component={route.component}
            options={{ tabBarLabel: ({ focused }) => <Text style={[styles.TextStyle, getTextStyle(focused)]}>{route.name}</Text> }}
          />
        ))}
      </Tab.Navigator>
    </View>
  )
}
