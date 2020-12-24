import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { View, Text, FlatList, Animated, TouchableOpacity, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CardView, InfoButton, InternetError, LoadProgress, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/native'
import { styles } from '../tab-current-tickets/tab-current-tickets.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, Icon } from '@theme'
import { List } from '../list/list'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../../models"

const ScreenID = 'TabCurrentTickets'

export interface TabCurrentTicketsProps {}

export const TabCurrentTickets: React.FunctionComponent<TabCurrentTicketsProps> = props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()
  let pullTimeoutValue
  const preset = 0
  // Pull in navigation via hook
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)

  const transData = [{ tournamentDate: 'May 31, 2020 | 9:00 PM', tournamentExpiry: 'Expires in 2d 14 hrs', tournamentName: 'The Sumit 15 Lac GTD', ticketType: 'Deposit Ticket', ticketValue: '5.5K', ticketRemaining: '3 available', ticketDescription: 'This is the ticket description. This could be as many characters. Need to display full description here. Could be 2-3 lines.', ticketUsed: false, ticketExpired: false },
    { tournamentDate: 'May 31, 2020 | 9:00 PM', tournamentExpiry: 'Expires in 2d 14 hrs', tournamentName: 'The Sumit 10 Lac GTD', ticketType: 'Deposit Ticket', ticketValue: '5.5K', ticketRemaining: '3 available', ticketDescription: 'This is the ticket description. This could be as many characters. Need to display full description here. Could be 2-3 lines.', ticketUsed: false, ticketExpired: false },
    { tournamentDate: 'May 31, 2020 | 9:00 PM', tournamentExpiry: 'Expires in 2d 14 hrs', tournamentName: 'The Sumit 5 Lac GTD', ticketType: 'Deposit Ticket', ticketValue: '5.5K', ticketRemaining: '3 available', ticketDescription: 'This is the ticket description. This could be as many characters. Need to display full description here. Could be 2-3 lines.', ticketUsed: false, ticketExpired: false },
    { tournamentDate: 'May 31, 2020 | 9:00 PM', tournamentExpiry: 'Expires in 2d 14 hrs', tournamentName: 'The Sumit 1 Lac GTD', ticketType: 'Deposit Ticket', ticketValue: '5.5K', ticketRemaining: '3 available', ticketDescription: 'This is the ticket description. This could be as many characters. Need to display full description here. Could be 2-3 lines.', ticketUsed: false, ticketExpired: false }]

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => {
      clearTimeout(timer)
    }
  }, [])

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      {loading ? <LoadProgress visible={true} /> : <List ticketsData={transData}/>}
    </SafeAreaView>
  )
}
