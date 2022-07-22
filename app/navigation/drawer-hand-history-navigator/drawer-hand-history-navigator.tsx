import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { Device } from '@utils'
import { HAND_HISTORY_TABS } from '@constants'

import { CashGameHandHistory } from '../../screens/drawer-hand-history/components/cash-game/cash-game'
import { TournamentHandHistory } from '../../screens/drawer-hand-history/components/tournaments/tournaments'

import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: HAND_HISTORY_TABS.cashGames.name, component: CashGameHandHistory, options: { title: HAND_HISTORY_TABS.cashGames.label } },
  { name: HAND_HISTORY_TABS.tournaments.name, component: TournamentHandHistory, options: { title: HAND_HISTORY_TABS.tournaments.label } },
]

export interface DrawerHandHistoryTopNavigatorProps {}

export const DrawerHandHistoryTopNavigator: React.FunctionComponent<DrawerHandHistoryTopNavigatorProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
    >
      {tabs.map((tab) => (<Tab.Screen key={tab.name} {...tab} />))}
    </Tab.Navigator>
  )
})
