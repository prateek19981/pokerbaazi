import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, InteractionManager } from 'react-native'

import { LoadProgress, useToaster } from '@components'
import { styles } from './tab-past-tickets.styles'
import { FilterButtons, List } from '../'

import { useStores } from '@models'

const ScreenID = 'TabPastTickets'

export interface TabPastTicketsProps {}

export const TabPastTickets: React.FunctionComponent<TabPastTicketsProps> = observer(props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  const { getUserTickets, totalPastRecords, pastTickets, resetData, clearRequests, showFilters } = rootStore.UserTicketsStore
  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState('pastTickets')

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserTicketsStore)

  const fetch = useCallback(async (tab = 'past', offset = 0, ticketType = '') => {
    await getUserTickets(ScreenID, tab, offset, ticketType)
  }, [])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetch('past', 0, 'pastTickets')
        setIsLoading(false)
      })()
    })
    return () => { task.cancel(); resetData(); clearRequests() }
  }, [])

  const showFilterData = useCallback(async (dataType) => {
    setFilter(dataType)
    setIsLoading(true)
    await fetch('past', 0, dataType)
    setIsLoading(false)
  }, [setIsLoading, setFilter])

  return (
    <View style={styles.Container}>
      { showFilters ? <View style={styles.Filters}>
        <FilterButtons
          filters={['Used', 'Expired']} toggleData={showFilterData}
        />
      </View> : null}
      {isLoading ? <LoadProgress visible={true} /> : <List ticketsData={pastTickets} tabName = 'past' fetchData={fetch} totalRecords={totalPastRecords} filterType={filter}/>}
    </View>
  )
})
