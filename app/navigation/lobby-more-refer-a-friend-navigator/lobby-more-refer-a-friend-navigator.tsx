import React from 'react'
import { Text } from 'react-native'

import { colors } from '@theme'
import { config } from '@config'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { ReferAndEarn } from '../../screens/lobby-more-refer-a-friend/refer-&-earn/refer-&-earn'
import { Transactions } from '../../screens/lobby-more-refer-a-friend/transaction-raf/transaction-raf'
import { FriendsInvited } from '../../screens/lobby-more-refer-a-friend/friends-invited/friends-invited'
import { styles } from './lobby-more-refer-a-friend-navigator.styles'
import { HowItWorks } from '../../screens/lobby-more-refer-a-friend/how-it-works'

const Tab = createMaterialTopTabNavigator()

export interface ReferralTopNavigatorProps {
  route: {
    params: {
      tab?: string
    }
  }
}

const tabs: any[] = [
  { name: 'Refer & Earn', component: ReferAndEarn },
  { name: 'Transactions', component: Transactions },
  { name: 'Friends Invited', component: FriendsInvited },
  { name: 'How It Works?', component: HowItWorks }
]

export const ReferralTopNavigator: React.FunctionComponent<ReferralTopNavigatorProps> = (props) => {
  const { tab } = props.route?.params || {}

  const getTextStyle = (focused) => ({
    color: colors.palette[focused ? 'blue67' : 'grey9E'],
    opacity: focused ? 1 : 0.5
  })

  return (
    <Tab.Navigator
      initialRouteName={tab}
      initialLayout={{ flex: 1 }}
      screenOptions={{
        lazy: true,
        tabBarStyle: styles.TabBarStyle,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarActiveTintColor: colors.palette.blue67,
        tabBarInactiveTintColor: colors.palette.grey9E,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarPressColor: colors.palette.transparent,
        tabBarPressOpacity: config.BUTTON_ACTIVE_OPACITY,
      }}
    >
      {tabs.map(route => (
        <Tab.Screen
          name={route.name}
          key={route.name}
          component={route.component}
          options={{ tabBarLabel: ({ focused }) => <Text style={[styles.LabelStyle, getTextStyle(focused)]}>{route.name}</Text> }}
        />
      ))}
    </Tab.Navigator>
  )
}
