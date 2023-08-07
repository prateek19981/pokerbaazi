import React, { FunctionComponent, useEffect } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { useTheme } from '@theme'
import { Device } from '@utils'
import { useStores } from '@models'

import { MyLeaderboard } from '../../screens/drawer-leaderboard/my-leaderboard'
import { makeMyLeaderboardScreenOptions } from './my-leaderboard-tab-navigator.styles'

const Tab = createMaterialTopTabNavigator()

const tabs: any = [
  { name: 'recent', component: MyLeaderboard, options: { title: 'Recent' } },
  { name: 'current', component: MyLeaderboard, options: { title: 'Current' } },
  { name: 'most', component: MyLeaderboard, options: { title: 'Preferred' } },
]

export interface MyLeaderboardTabNavigatorProps {}

export const MyLeaderboardTabNavigator: FunctionComponent<MyLeaderboardTabNavigatorProps> = () => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeMyLeaderboardScreenOptions(colors, isDark, true, 3)

  const store = useStores()

  useEffect(() => {
    store.LeaderboardStore.fetchMyLeaderboards()
  }, [])

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.black18 }}
      initialRouteName={'current'}
    >
      {tabs.map((tab) => (<Tab.Screen key={tab.name} {...tab} />))}
    </Tab.Navigator>
  )
}
