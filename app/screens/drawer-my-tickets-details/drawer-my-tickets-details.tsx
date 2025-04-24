import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View } from 'react-native'

import { makeStyles } from './drawer-my-ticket-details.styles'
import { LoadProgress, ScreenHeader } from '@components'
import { List } from './components/list/list'
import { useStores } from '@models'
import { useTheme } from '@theme'

interface DrawerMyTicketsDetailsProps {
  route?: {
    params?: {
      tournamentName: string
      tournamentStartDate: string
      tournamentKey: string
      tournamentBuyIn: string
      isRefundable: boolean
      refundableAmount: number
    }
  }
}

export const DrawerMyTicketsDetails: React.FunctionComponent<DrawerMyTicketsDetailsProps> = observer((props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  // Pull in navigation via hook
  // const navigation = useNavigation()
  const [ticketsData, setTicketsData] = useState([])
  const { getUserTickets, getTicketDataById } = rootStore.UserTicketsStore
  const  {params = {}} = props.route
  const { tournamentName = '', tournamentStartDate = '', tournamentKey = '', tournamentBuyIn = 0, isRefundable = false, refundableAmount = 0} = params
  const [isLoading, setIsLoading] = useState(true)

  const fetch = () => {
    // await getUserTickets(screenId, 'upcoming', 0)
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
      {isLoading ? <LoadProgress visible={true}/> : <List ticketsData={ticketsData} tournamentDate={tournamentStartDate} buyIn={tournamentBuyIn} isRefundable={isRefundable} refundableAmount={refundableAmount}/>}
    </View>
  )
})
