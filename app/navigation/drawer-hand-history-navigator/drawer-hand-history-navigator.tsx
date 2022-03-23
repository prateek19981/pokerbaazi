import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'

import { CashGameHandHistory } from '../../screens/drawer-hand-history/components/cash-game/cash-game'
import { TournamentHandHistory } from '../../screens/drawer-hand-history/components/tournaments/tournaments'

import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { Device } from '@utils'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'CASH GAMES', component: CashGameHandHistory, },
  { name: 'TOURNAMENTS', component: TournamentHandHistory, },
]

export interface DrawerHandHistoryTopNavigatorProps {}

export const DrawerHandHistoryTopNavigator: React.FunctionComponent<DrawerHandHistoryTopNavigatorProps> = observer(() => {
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
})
