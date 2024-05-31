import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { Device } from '@utils'
import { API_GAME_TYPES, HAND_HISTORY_TABS } from '@constants'

import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { TableHistoryList } from '../../screens/drawer-hand-history/components'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: HAND_HISTORY_TABS.cashGames.name, component: TableHistoryList, options: { title: HAND_HISTORY_TABS.cashGames.label }, initialProps: { gameType: API_GAME_TYPES.CASH } },
  { name: HAND_HISTORY_TABS.tournaments.name, component: TableHistoryList, options: { title: HAND_HISTORY_TABS.tournaments.label }, initialProps: { gameType: API_GAME_TYPES.TOURNAMENT } },
  { name: HAND_HISTORY_TABS.ofp.name, component: TableHistoryList, options: { title: HAND_HISTORY_TABS.ofp.label }, initialProps: { gameType: API_GAME_TYPES.OFP } },
]

export interface DrawerHandHistoryTopNavigatorProps {}

export const DrawerHandHistoryTopNavigator: React.FunctionComponent<DrawerHandHistoryTopNavigatorProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 3)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorHigh }}
    >
      {tabs.map(({ name, initialProps, component: Screen, options }) => (
        <Tab.Screen key={name} name={name} options={options}>
          {props => <Screen {...props} {...initialProps} />}
        </Tab.Screen>
      ))}

    </Tab.Navigator>
  )
})
