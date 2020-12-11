import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, Image, FlatList } from 'react-native'
import { styles } from './my-ticket-details.styles'
import { CardView, InternetError, LoadProgress, ScreenHeader } from '@components'
import { MainTourneysList } from './components'
import Presets from '../drawer-my-tickets/list-item.presets'
import { colors, fonts } from '@theme'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../../models"
import TicketExpiredIcon from './components/list-item/assets/ticket-expired-icon.svg'

const ticketWorthIcon = require('./components/list-item/assets/cash-games-buy-in-icon.png')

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
  const Eligibility = {
    available: 'Eligible Tournaments',
    claimed: 'Claimed in',
  }
  const { ticketName, ticketValue, description, ticketStatus, ticketBackground, ticketAvailable } = route?.params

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
        title={ticketName}
      />
      <View style={styles.TicketContainer}>
        <View style={styles.TicketDetails}>
          <View style={styles.TicketWorthContainer}>
            <Text style={styles.TicketWorth}>Ticket Worth:</Text>
            <Image style={styles.TicketIcon}
              source={ticketWorthIcon}
            />
            <Text style={styles.TicketValue}>{ticketValue}</Text>
          </View>
          <View style={[styles.TicketStatusContainer, { backgroundColor: ticketBackground }]}>
            <Text style={styles.TicketStatusText}>{ticketStatus}</Text>
          </View>
        </View>
        <View style={styles.TicketDescContainer}>
          <Text style={styles.TicketDesc}>{description}</Text>
        </View>
      </View>
      {!!ticketAvailable && (<View style={{ marginTop: 18, marginBottom: 14, marginLeft: 22 }}>
        <Text style={{
          fontFamily: fonts.medium,
          fontSize: 14,
        }}>{ticketAvailable === 1 ? Eligibility.available : ticketAvailable === 2 ? Eligibility.claimed : ''}</Text>
      </View>)}
      {ticketAvailable ? (<View style={styles.ListContainer}>
        {loading ? <LoadProgress visible={true} /> : <MainTourneysList />}
      </View>
      ) : <View style={styles.TicketExpiredContainer}>
        <TicketExpiredIcon />
        <Text style={styles.TicketExpiredText}>This ticket has expired</Text>
      </View>}
    </View>
  )
}
