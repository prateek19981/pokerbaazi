import * as React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { ScreenHeader } from '@components'
import { styles } from './drawer-my-tickets.styles'
import { Device } from '@utils'
import { useStores } from '@models'
import { TabCurrentTickets } from './components/tab-current-tickets/tab-current-tickets'
import { TabPastTickets } from './components/tab-past-tickets/tab-past-tickets'
import { Tabs } from './components/tabs/tabs'

const Tab = createMaterialTopTabNavigator()

export interface DrawerMyTicketsProps {
}

export const DrawerMyTickets: React.FunctionComponent<DrawerMyTicketsProps> = props => {
  const width = Device.screenWidth

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'My Tickets'}
      />
      <Tab.Navigator screenOptions={{ lazy: true }} initialLayout={{ width: width, height: 100 }} tabBar={props => <Tabs {...props} />}>
        <Tab.Screen name="CURRENT TICKETS" component={TabCurrentTickets} />
        <Tab.Screen name="PAST TICKETS" component={TabPastTickets} />
      </Tab.Navigator>
    </View>
  )
}
