import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { View, Text, FlatList, Animated, TouchableOpacity, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CardView, InfoButton, InternetError, LoadProgress, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/native'
import { styles } from '../tab-past-tickets/tab-past-tickets.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, Icon } from '@theme'
import { List } from '../list/list'
import { FilterButtons } from '../filter-buttons/filter-buttons'
import { useStores } from '@models'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../../models"

const ScreenID = 'RealCashMyTransaction'

export interface TabPastTicketsProps {}

export const TabPastTickets: React.FunctionComponent<TabPastTicketsProps> = props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  const { getUserTickets, pastTickets } = rootStore.UserTicketsStore
  useEffect(() => {
    getUserTickets(ScreenID, 'past', 0, 50)
  }, [])
  let pullTimeoutValue
  const preset = 0
  // Pull in navigation via hook
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)

  const transData = [{ tournamentDate: 'May 31, 2020 | 9:00 PM', tournamentExpiry: 'Expires in 2d 14 hrs', tournamentName: 'The Sumit 15 Lac GTD', ticketType: 'Deposit Ticket', ticketValue: '5.5K', ticketRemaining: '3 of 5 left', ticketUsed: false, ticketExpired: true },
    { tournamentDate: 'May 31, 2020 | 9:00 PM', tournamentExpiry: 'Expires in 2d 14 hrs', tournamentName: 'The Sumit 10 Lac GTD', ticketType: 'Deposit Ticket', ticketValue: '5.5K', ticketRemaining: '3 of 5 left', ticketUsed: true, ticketExpired: false }]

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
      <View style={{ marginLeft: 20, marginTop: 20, marginBottom: 5 }}>
        <FilterButtons
          filters={['Used', 'Expired']}
        />
      </View>
      {loading ? <LoadProgress visible={true} /> : <List ticketsData={transData}/>}
    </SafeAreaView>
  )
}
