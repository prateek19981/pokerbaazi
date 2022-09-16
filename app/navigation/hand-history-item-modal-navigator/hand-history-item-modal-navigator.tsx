import React from 'react'
import { observer } from 'mobx-react-lite'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { useTheme } from '@theme'
import { Device } from '@utils'

import { Summary } from '../../screens/drawer-hand-history-item-modal/components/summary/summary'
import { Detail } from '../../screens/drawer-hand-history-item-modal/components/detail/detail'

import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { LoadProgress } from '@components'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'SUMMARY', component: Summary },
  { name: 'DETAILS', component: Detail },
]

interface DrawerHandHistoryItemModalTopNavigatorProps {
  sessionData: any
  handData: any
  isLoading: boolean
}

export const DrawerHandHistoryItemModalTopNavigator = observer((props: DrawerHandHistoryItemModalTopNavigatorProps) => {
  const { sessionData, handData, isLoading } = props
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, false, 2)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
    >
      {tabs.map(({ name, component: Screen }) => (
        <Tab.Screen key={name} name={name}>
          {() => isLoading ? <LoadProgress absoluteCenter={true}/> : <Screen sessionData={sessionData} handData={handData}/>}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
})
