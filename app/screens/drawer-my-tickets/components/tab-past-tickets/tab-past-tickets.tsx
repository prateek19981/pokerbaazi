import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, InteractionManager } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LoadProgress, useToaster } from '@components'
import { styles } from '../tab-past-tickets/tab-past-tickets.styles'
import { Device } from '@utils'
import { List } from '../list/list'
import { FilterButtons } from '../filter-buttons/filter-buttons'
import { useStores } from '@models'

const ScreenID = 'TabPastTickets'

export interface TabPastTicketsProps {}

export const TabPastTickets: React.FunctionComponent<TabPastTicketsProps> = observer(props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  const { getUserTickets, totalPastRecords, pastTickets, usedPastTickets, expiredPastTickets, filterFlag, clearData, clearRequests } = rootStore.UserTicketsStore
  const [isLoading, setIsLoading] = useState(true)
  const [ticketsData, setTicketsData] = useState([])
  const [filter, setFilter] = useState('pastTickets')

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserTicketsStore)

  const fetch = async (tab = 'past', offset = 0, limit = 10) => {
    await getUserTickets(ScreenID, tab, offset, limit)
  }

  useEffect(() => {
    if (filter === 'usedPastTickets') {
      setTicketsData(usedPastTickets)
    } else if (filter === 'expiredPastTickets') {
      setTicketsData(expiredPastTickets)
    } else {
      setTicketsData(pastTickets)
    }
  }, [pastTickets, usedPastTickets, expiredPastTickets, filter])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetch()
        setIsLoading(false)
      })()
    })
    return () => { task.cancel(); clearData(); clearRequests() }
  }, [])

  const showFilterData = (dataType) => {
    setFilter(dataType)
  }

  return (
    <View style={styles.Container}>
      { pastTickets.length > 0 ? <View style={styles.Filters}>
        <FilterButtons
          filters={['Used', 'Expired']} toggleData={showFilterData}
        />
      </View> : null}
      {isLoading ? <LoadProgress visible={true} /> : <List ticketsData={ticketsData} tabName = 'past' fetchData={fetch} totalRecords={totalPastRecords} loadMore={filterFlag} filterType={filter}/>}
    </View>
  )
})
