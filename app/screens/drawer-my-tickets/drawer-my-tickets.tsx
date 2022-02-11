import * as React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { makeStyles } from './drawer-my-tickets.styles'
import { DrawerMyTicketsTopNavigator } from '../../navigation/drawer-my-tickets-navigator'
import { useTheme } from '@theme'

export interface DrawerMyTicketsProps {
}

export const DrawerMyTickets: React.FunctionComponent<DrawerMyTicketsProps> = props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'My Tickets'}
      />
      <DrawerMyTicketsTopNavigator/>
    </View>
  )
}
