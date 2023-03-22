import React, { FunctionComponent } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { useTheme } from '@theme'
import { Device } from '@utils'
import { LEADERBOARD_TABS } from '@constants'

import { CashLeaderboardTab } from '../../screens/drawer-leaderboard/cash-leaderboard-tab'
import { TournamentLeaderboardTab } from '../../screens/drawer-leaderboard/tournament-leaderboard-tab'

import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { MyLeaderboard } from '../../screens/drawer-leaderboard/my-leaderboard'
import { makeMyLeaderboardScreenOptions } from './drawer-leaderboard.styles'
const Tab = createMaterialTopTabNavigator()

const tabs: any = [
  { name: 'recent', component: MyLeaderboard, options: { title: 'Recent' } },
  { name: 'current', component: MyLeaderboard, options: { title: 'Current' } },
  { name: 'most', component: MyLeaderboard, options: { title: 'Most' } },
]

export interface LeaderboardsTopNavigatorProps {}

export const LeaderboardsTopNavigator: FunctionComponent<LeaderboardsTopNavigatorProps> = () => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeMyLeaderboardScreenOptions(colors, isDark, true, 3)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.black18 }}
      initialRouteName={'current'}
    >
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} {...tab} />
      ))}
    </Tab.Navigator>
  )
}
