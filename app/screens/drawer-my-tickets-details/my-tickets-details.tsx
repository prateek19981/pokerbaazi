import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, Image, FlatList } from 'react-native'
import { styles } from './my-ticket-details.styles'
import { CardView, InternetError, LoadProgress, ScreenHeader } from '@components'
import { colors, fonts } from '@theme'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../../models"
import TicketExpiredIcon from './components/list-item/assets/ticket-expired-icon.svg'
import { List } from '../drawer-my-tickets-details/components'
import Data from './components/list/assets/data.json'

interface MyTicketsDetailsProps {
  route?: any
}

export const MyTicketsDetails: React.FunctionComponent<MyTicketsDetailsProps> = ({ route }) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()

  // Pull in navigation via hook
  // const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const { tournamentName, tournamentDate } = route?.params

  useEffect(() => {
    const loadTimeoutValue = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => {
      clearTimeout(loadTimeoutValue)
    }
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={tournamentName}
      />
      {loading ? <LoadProgress visible={true} /> : <List ticketsData = {Data} tournamentDate={tournamentDate}/>}
    </View>
  )
}
