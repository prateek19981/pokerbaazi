import * as React from 'react'
import { useEffect, useRef } from 'react'
import { InteractionManager, View } from 'react-native'

import { observer } from 'mobx-react-lite'
import { ScreenHeader } from '../../components'

import { styles } from './my-tickets.styles'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device } from '@utils'

import { useStores } from '@models'
import { TabCurrentTickets, Tabs, TabPastTickets } from './components'

const Tab = createMaterialTopTabNavigator()

export interface MyTicketsProps {
}

export const MyTickets: React.FunctionComponent<MyTicketsProps> = observer(props => {
  const unsubscribe = useRef(null)
  const store = useStores()

  // NOTE: These values are consistent with YouTube
  // header/footer, this is approved by Avneet. Do
  // not change.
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
})
