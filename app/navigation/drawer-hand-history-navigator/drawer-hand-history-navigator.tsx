import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '@theme'
import { CashGameHandHistory } from '../../screens/drawer-hand-history/components/cash-game/cash-game'
import { TournamentHandHistory } from '../../screens/drawer-hand-history/components/tournaments/tournaments'
import { styles } from './drawer-hand-history-navigator.syles'
import { observer } from 'mobx-react-lite'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'CASH GAMES', component: CashGameHandHistory, },
  { name: 'TOURNAMENTS', component: TournamentHandHistory, },
]

export interface DrawerHandHistoryTopNavigatorProps {}

export const DrawerHandHistoryTopNavigator: React.FunctionComponent<DrawerHandHistoryTopNavigatorProps> = observer((props) => {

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
})
