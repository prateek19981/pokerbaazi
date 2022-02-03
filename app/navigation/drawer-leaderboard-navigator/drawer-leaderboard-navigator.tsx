import React, { FunctionComponent } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { colors } from '@theme'

import { CashLeaderboardTab } from '../../screens/drawer-leaderboard/cash-leaderboard-tab/cash-leaderboard-tab'
import { TournamentLeaderboardTab } from '../../screens/drawer-leaderboard/tournament-leaderboard-tab/tournament-leaderboard-tab'

import { styles } from './drawer-leaderboard-navigator.styles'

const Tab = createMaterialTopTabNavigator()

const tabs: any = [
  { name: 'Cash', component: CashLeaderboardTab },
  { name: 'Tournament', component: TournamentLeaderboardTab },
]

export interface LeaderboardsTopNavigatorProps {
}

export const LeaderboardsTopNavigator: FunctionComponent<LeaderboardsTopNavigatorProps> = () => {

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
