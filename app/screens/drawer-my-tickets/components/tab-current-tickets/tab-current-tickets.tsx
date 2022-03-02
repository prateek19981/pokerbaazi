import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { InteractionManager, View } from 'react-native'

import { LoadProgress } from '@components'
import { useStores } from '@models'

import { List } from '../'
import { makeStyles } from './tab-current-tickets.styles'
import { useTheme } from '@theme'

const screenId = 'TabCurrentTickets'

export interface TabCurrentTicketsProps {}

export const TabCurrentTickets: React.FunctionComponent<TabCurrentTicketsProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { tournaments, totalCurrentRecords } = store.UserTicketsStore

  const [isLoading, setIsLoading] = useState(true)
  const [tournamentsData, setTournamentsData] = useState([])

  const fetchTickets = useCallback(async (tab = 'upcoming', offset = 0) => {
    await store.UserTicketsStore.getUserTickets(screenId, tab, offset)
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
        await fetchTickets()
        setIsLoading(false)
      })()
    })
    return () => {
      task.cancel()
      store.UserTicketsStore.resetData()
      store.UserTicketsStore.clearRequests()
    }
  }, [])

  return (
    <View style={styles.Container}>
      {
        isLoading
          ? <LoadProgress visible={true} />
          : (
            <List
              ticketsData={tournamentsData}
              tabName = 'upcoming'
              fetchData={fetchTickets}
              totalRecords={totalCurrentRecords}
            />
            )
      }
    </View>
  )
})
