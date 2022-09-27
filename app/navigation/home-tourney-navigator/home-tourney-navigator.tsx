import React, { FunctionComponent } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Tabs } from '../../screens/home-tourney/components'
import { Device } from '@utils'

const Tab = createMaterialTopTabNavigator()

interface HomeTourneyTopNavigatorProps {
  tabs: any[]
  route
  renderScreen: (a: any, b: any) => React.ReactNode
  onViewAllFiltersPress: () => void
}

const width = Device.screenWidth

export const HomeTourneyTopNavigator: FunctionComponent<HomeTourneyTopNavigatorProps> = (props) => {
  const { tabs, route, renderScreen, onViewAllFiltersPress } = props
  const { tab } = route?.params || { tab: 'AllTourneysList' }

  return (
    <Tab.Navigator
      screenOptions={{ lazy: false }}
      initialLayout={{ width, height: 100 }}
      tabBar={props => <Tabs {...props} onViewAllFiltersPress={onViewAllFiltersPress}/>}
      initialRouteName={tab}
    >
      {
        tabs.map(tab => (
          <Tab.Screen name={tab.name} key={tab.name}>
            {(props) => renderScreen(props, tab)}
          </Tab.Screen>
        ))
      }
    </Tab.Navigator>
  )
}
