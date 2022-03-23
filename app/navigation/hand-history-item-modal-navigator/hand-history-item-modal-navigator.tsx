import React, { FunctionComponent } from 'react'
import { useTheme } from '@theme'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { observer } from 'mobx-react-lite'
import { Summary } from '../../screens/drawer-hand-history-item-modal/components/summary/summary'
import { Detail } from '../../screens/drawer-hand-history-item-modal/components/detail/detail'
import { Device } from '@utils'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'SUMMARY', component: Summary, },
  { name: 'DETAILS', component: Detail, },
]

interface DrawerHandHistoryItemModalTopNavigatorProps {}

export const DrawerHandHistoryItemModalTopNavigator: FunctionComponent<DrawerHandHistoryItemModalTopNavigatorProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, false, 2)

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
