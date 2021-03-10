import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { InteractionManager, View } from 'react-native'

import { LoadProgress, useToaster } from '@components'
import { styles } from './tab-current-tickets.styles'
import { List } from '../'
import { useStores } from '@models'

const ScreenID = 'TabCurrentTickets'

export interface TabCurrentTicketsProps {}

export const TabCurrentTickets: React.FunctionComponent<TabCurrentTicketsProps> = observer(props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  const { tournaments, totalUpcomingRecords, getUserTickets, resetData, filterFlag, clearRequests } = rootStore.UserTicketsStore
  const [isLoading, setIsLoading] = useState(true)
  const [tournamentsData, setTournamentsData] = useState([])
  const { showTourneyLoader, setShowTourneyLoader } = rootStore.HomeTourneysList

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserTicketsStore)

  useEffect(() => {
    // For immediately showing loader on tourney listing page when going back
    if (!showTourneyLoader && !isLoading) {
      setShowTourneyLoader(true)
    }
  }, [isLoading])

  const fetch = useCallback(async (tab = 'upcoming', offset = 0, limit = 10) => {
    await getUserTickets(ScreenID, tab, offset, limit)
  }, [])

  useEffect(() => {
    const updatedTournament = []
    for (const id in tournaments) {
      updatedTournament.push({ tournamentKey: id, ...tournaments[id] })
    }
    setTournamentsData(updatedTournament)
  }, [tournaments])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetch()
        setIsLoading(false)
      })()
    })
    return () => { task.cancel(); resetData(); clearRequests() }
  }, [])

  return (
    <View style={styles.Container}>
      {isLoading ? <LoadProgress visible={true} /> : <List ticketsData={tournamentsData} tabName = 'upcoming' fetchData={fetch} totalRecords={totalUpcomingRecords} loadMore={filterFlag}/>}
    </View>
  )
})
