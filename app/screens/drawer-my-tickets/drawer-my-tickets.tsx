import * as React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './drawer-my-tickets.styles'
import { DrawerMyTicketsTopNavigator } from '../../navigation/drawer-my-tickets-navigator'

export interface DrawerMyTicketsProps {
}

export const DrawerMyTickets: React.FunctionComponent<DrawerMyTicketsProps> = props => {

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'My Tickets'}
      />
      <DrawerMyTicketsTopNavigator/>
    </View>
  )
}
