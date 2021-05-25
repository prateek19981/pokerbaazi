import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Tabs } from '../../screens/lobby-rewards/components/tabs/tabs'
import { History, StatusBenefits, Store } from '../../screens/lobby-rewards/components'
import { Device } from '@utils'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'Status & Benefits', component: StatusBenefits },
  { name: 'Store', component: Store },
  { name: 'History', component: History },
]

interface LobbyRewardsTopNavigatorProps {
}

export const LobbyRewardsTopNavigator: React.FunctionComponent<LobbyRewardsTopNavigatorProps> = (props) => {

  const width = Device.screenWidth * 0.75

  return (
    <Tab.Navigator lazy={true} initialLayout={{ width: width, height: 42 }} tabBar={props => <Tabs {...props} />}>
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} {...tab} />
      ))}
    </Tab.Navigator>
  )
}
