import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { InteractionManager, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CardView, LoadProgress, ScreenHeader, useToaster } from '@components'
import { styles } from '../tab-current-tickets/tab-current-tickets.styles'
import { Device } from '@utils'
import { List } from '../list/list'
import { useStores } from '@models'

const ScreenID = 'TabCurrentTickets'

export interface TabCurrentTicketsProps {}

export const TabCurrentTickets: React.FunctionComponent<TabCurrentTicketsProps> = observer(props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  const { tournaments, totalUpcomingRecords, getUserTickets, filterFlag, clearRequests } = rootStore.UserTicketsStore
  const [isLoading, setIsLoading] = useState(true)
  const [tournamentsData, setTournamentsData] = useState([])

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserTicketsStore)

  const fetch = useCallback(async (tab = 'upcoming', offset = 0, limit = 10) => {
    await getUserTickets(ScreenID, tab, offset, limit)
    const updatedTournament = []
    for (const [key, value] of tournaments) {
      updatedTournament.push({ tournamentKey: key, ...value })
    }
    setTournamentsData(updatedTournament)
  }, [])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetch()
        setIsLoading(false)
      })()
    })
    return () => { task.cancel(); clearRequests() }
  }, [])

  return (
    <View style={styles.Container}>
      {isLoading ? <LoadProgress visible={true} /> : <List ticketsData={tournamentsData} tabName = 'upcoming' fetchData={fetch} totalRecords={totalUpcomingRecords} loadMore={filterFlag}/>}
    </View>
  )
})
