import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View } from 'react-native'
import moment from 'moment'

import { styles } from './my-ticket-details.styles'
import { LoadProgress, ScreenHeader } from '@components'
import { List } from '../drawer-my-tickets-details/components'
import { useStores } from '@models'

interface MyTicketsDetailsProps {
  route?: {
    params?: {
      tournamentName: string,
      tournamentStartDate: string,
      tournamentKey: string,
      tournamentBuyIn: string
    }
  }
}

const ScreenID = 'MyTicketsDetails'

export const MyTicketsDetails: React.FunctionComponent<MyTicketsDetailsProps> = observer((props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()

  // Pull in navigation via hook
  // const navigation = useNavigation()
  const [ticketsData, setTicketsData] = useState([])
  const { getUserTickets, getTicketDataById } = rootStore.UserTicketsStore
  const { tournamentName, tournamentStartDate, tournamentKey, tournamentBuyIn } = props.route?.params
  const [isLoading, setIsLoading] = useState(false)

  const fetch = async () => {
    await getUserTickets(ScreenID, 'upcoming', 0, 10)
    const { tickets } = getTicketDataById(tournamentKey)
    setTicketsData(tickets)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetch()
      setIsLoading(false)
    })()
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={tournamentName}
      />
      {isLoading ? <LoadProgress visible={true}/> : <List ticketsData={ticketsData} tournamentDate={tournamentStartDate} buyIn={tournamentBuyIn} fetchData={fetch}/>}
    </View>
  )
})
