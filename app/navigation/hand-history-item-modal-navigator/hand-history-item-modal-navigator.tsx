import React from 'react'
import { observer } from 'mobx-react-lite'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { fonts, useTheme } from '@theme'
import { Device } from '@utils'

import { Summary } from '../../screens/drawer-hand-history-item-modal/components/summary/summary'
import { Detail } from '../../screens/drawer-hand-history-item-modal/components/detail/detail'
import { CustomView, LoadProgress } from '@components'
import { Text } from 'react-native'
import { getTopTabBarScreenOptions, styles } from './hand-history-item-modal-navigator.styles'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'Summary', component: Summary },
  { name: 'Details', component: Detail }
]

interface DrawerHandHistoryItemModalTopNavigatorProps {
  sessionData: any
  handData: any
  miniGamesTypeId: any
  tableId: any
  isLoading: boolean
}

export const DrawerHandHistoryItemModalTopNavigator = observer((props: DrawerHandHistoryItemModalTopNavigatorProps) => {
  const { isLoading } = props
  const topTabBarScreenOptions = getTopTabBarScreenOptions(false, tabs, fonts)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={styles.InitialLayout}
      sceneContainerStyle={styles.ScreenContainer}
    >
      {tabs.map(({ name, component: Screen }) => (
        <Tab.Screen key={name} name={name} options={{
          tabBarLabel: ({ focused }) => (<CustomView style={styles.TabBarViewStyle}><Text style={focused ? styles.TabBarLabelFocused : styles.TabBarLabelNotFocused}>{name}</Text></CustomView>)
        }}>
          {() => (isLoading ? <LoadProgress absoluteCenter={true} /> : <Screen {...props} />)}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
})
