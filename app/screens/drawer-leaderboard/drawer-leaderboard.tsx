import * as React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { ScreenHeader } from '@components'
import { styles } from './drawer-leaderboard.styles'
import { Device } from '@utils'
import { useStores } from '@models'
import { CashLeaderboard } from './components/cash-leaderboard'
import { TournamentLeaderboard } from './components/tournament-leaderboard'
import { Tabs } from './components/tabs/tabs'
import { colors } from '@theme'

const Tab = createMaterialTopTabNavigator()

export interface LeaderboardsProps {
  navigation: any
  route: {
    params: {
      tab?: string
    }
  }
}

export const Leaderboards: React.FunctionComponent<LeaderboardsProps> = () => {
  const width = Device.screenWidth
  // const { tab } = props.route?.params || {}
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Leaderboards'} />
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
        <Tab.Screen name="TournamentLeaderboard" component={TournamentLeaderboard} />
        <Tab.Screen name="CashLeaderboard" component={CashLeaderboard} />
      </Tab.Navigator>
    </View>
  )
}
