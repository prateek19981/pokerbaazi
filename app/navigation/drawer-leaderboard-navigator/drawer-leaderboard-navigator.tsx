import React, { FunctionComponent } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from '@theme'

import { CashLeaderboardTab } from '../../screens/drawer-leaderboard/cash-leaderboard-tab/cash-leaderboard-tab'
import {
  TournamentLeaderboardTab,
} from '../../screens/drawer-leaderboard/tournament-leaderboard-tab/tournament-leaderboard-tab'

import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { Device } from '@utils'

const Tab = createMaterialTopTabNavigator()

const tabs: any = [
  { name: 'Cash', component: CashLeaderboardTab },
  { name: 'Tournament', component: TournamentLeaderboardTab },
]

export interface LeaderboardsTopNavigatorProps {
}

export const LeaderboardsTopNavigator: FunctionComponent<LeaderboardsTopNavigatorProps> = () => {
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
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} {...tab} />
      ))}
    </Tab.Navigator>
  )
}
