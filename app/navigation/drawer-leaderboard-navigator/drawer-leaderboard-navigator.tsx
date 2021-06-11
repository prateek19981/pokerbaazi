import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './drawer-leaderboard-navigator.styles'
import { colors } from '@theme'
import { LeaderboardTab } from '../../screens/drawer-leaderboard/leaderboard-tab/leaderboard-tab'

const Tab = createMaterialTopTabNavigator()

// Using same component for showing cash and tournament listing
const tabs: any = [
  { name: 'Cash', component: LeaderboardTab },
  { name: 'Tournament', component: LeaderboardTab },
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
