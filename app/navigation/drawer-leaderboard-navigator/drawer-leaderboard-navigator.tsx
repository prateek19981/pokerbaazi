import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './drawer-leaderboard-navigator.styles'
import { CashLeaderboard } from '../../screens/drawer-leaderboard/components/cash-leaderboard'
import { TournamentLeaderboard } from '../../screens/drawer-leaderboard/components/tournament-leaderboard'
import { colors } from '@theme'

const Tab = createMaterialTopTabNavigator()

const tabs: any = [
  { name: 'Cash', component: CashLeaderboard },
  { name: 'Tournament', component: TournamentLeaderboard },
]

export interface LeaderboardsTopNavigatorProps {
}

export const LeaderboardsTopNavigator: React.FunctionComponent<LeaderboardsTopNavigatorProps> = (props) => {

  return (
    <Tab.Navigator
      screenOptions={{
        lazy: false,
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
