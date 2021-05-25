import React, { FunctionComponent } from 'react'
import { colors } from '@theme'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './hand-history-item-modal-navigator.styles'
import { observer } from 'mobx-react-lite'
import { Summary } from '../../screens/drawer-hand-history-item-modal/components/summary/summary'
import { Detail } from '../../screens/drawer-hand-history-item-modal/components/detail/detail'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'SUMMARY', component: Summary, },
  { name: 'DETAILS', component: Detail, },
]

interface DrawerHandHistoryItemModalTopNavigatorProps {}

export const DrawerHandHistoryItemModalTopNavigator: FunctionComponent<DrawerHandHistoryItemModalTopNavigatorProps> = observer((props) => {
  return (
    <Tab.Navigator
      screenOptions={{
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
