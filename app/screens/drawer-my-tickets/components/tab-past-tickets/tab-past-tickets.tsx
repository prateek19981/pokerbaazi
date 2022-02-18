import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, InteractionManager } from 'react-native'

import { LoadProgress } from '@components'
import { useStores } from '@models'

import { FilterButtons, List } from '../'
import { makeStyles } from './tab-past-tickets.styles'
import { useTheme } from '@theme'

const screenId = 'TabPastTickets'

export interface TabPastTicketsProps {}

export const TabPastTickets: React.FunctionComponent<TabPastTicketsProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { totalPastRecords, pastTickets, showFilters } = store.UserTicketsStore

  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState('pastTickets')

  const fetchTickets = useCallback(async (tab = 'past', offset = 0, ticketType = '') => {
    await store.UserTicketsStore.getUserTickets(screenId, tab, offset, ticketType)
  }, [])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetchTickets('past', 0, 'pastTickets')
        setIsLoading(false)
      })()
    })
    return () => {
      task.cancel()
      store.UserTicketsStore.resetData()
    }
  }, [])

  const showFilterData = useCallback(async (dataType) => {
    setFilter(dataType)
    setIsLoading(true)
    await fetchTickets('past', 0, dataType)
    setIsLoading(false)
  }, [setIsLoading, setFilter])

  return (
    <View style={styles.Container}>
      {
        showFilters
          ? (
            <View style={styles.Filters}>
              <FilterButtons filters={['Used', 'Expired']} toggleData={showFilterData} />
            </View>
            )
          : null
      }
      {
        isLoading
          ? <LoadProgress visible={true} />
          : <List
              ticketsData={pastTickets}
              tabName = 'past'
              fetchData={fetchTickets}
              totalRecords={totalPastRecords}
              filterType={filter}
          />
      }
    </View>
  )
})
