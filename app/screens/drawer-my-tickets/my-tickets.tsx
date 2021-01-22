import * as React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { ScreenHeader } from '@components'
import { styles } from './my-tickets.styles'
import { Device } from '@utils'
import { useStores } from '@models'
import { TabCurrentTickets, Tabs, TabPastTickets } from './components'

const Tab = createMaterialTopTabNavigator()

export interface MyTicketsProps {
}

export const MyTickets: React.FunctionComponent<MyTicketsProps> = props => {
  const width = Device.screenWidth

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'My Tickets'}
      />
      <Tab.Navigator lazy={true} initialLayout={{ width: width, height: 100 }} tabBar={props => <Tabs {...props} />}>
        <Tab.Screen name="CURRENT TICKETS" component={TabCurrentTickets} />
        <Tab.Screen name="PAST TICKETS" component={TabPastTickets} />
      </Tab.Navigator>
    </View>
  )
}
