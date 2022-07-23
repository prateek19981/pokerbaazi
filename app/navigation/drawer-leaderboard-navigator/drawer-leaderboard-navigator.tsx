import React, { FunctionComponent } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { useTheme } from '@theme'
import { Device } from '@utils'
import { LEADERBOARD_TABS } from '@constants'

import { CashLeaderboardTab } from '../../screens/drawer-leaderboard/cash-leaderboard-tab'
import { TournamentLeaderboardTab } from '../../screens/drawer-leaderboard/tournament-leaderboard-tab'

import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
const Tab = createMaterialTopTabNavigator()

const tabs: any = [
  { name: LEADERBOARD_TABS.cashGames.name, component: CashLeaderboardTab, options: { title: LEADERBOARD_TABS.cashGames.label } },
  { name: LEADERBOARD_TABS.tournaments.name, component: TournamentLeaderboardTab, options: { title: LEADERBOARD_TABS.tournaments.label } },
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
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
    >
      {tabs.map((tab) => (<Tab.Screen key={tab.name} {...tab}/>))}
    </Tab.Navigator>
  )
}
