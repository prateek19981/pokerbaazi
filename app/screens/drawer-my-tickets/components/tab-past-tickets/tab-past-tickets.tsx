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
  const { getUserTickets, pastTickets, usedPastTickets, expiredPastTickets } = rootStore.UserTicketsStore
  const [isLoading, setIsLoading] = useState(false)
  const [ticketsdata, setTicketsData] = useState([])
  const [filter, setFilter] = useState('')

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserTicketsStore)

  const fetch = async () => {
    await getUserTickets(ScreenID, 'past', 0, 50)
  }

  useEffect(() => {
    if (filter === 'usedPastTickets') {
      setTicketsData(usedPastTickets)
    } else if (filter === 'expiredPastTickets') {
      setTicketsData(expiredPastTickets)
    } else {
      setTicketsData(pastTickets)
    }
  }, [pastTickets, usedPastTickets, expiredPastTickets])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetch()
        setIsLoading(false)
      })()
    })
    return () => task.cancel()
  }, [])

  const showFilterData = (dataType) => {
    setTicketsData(pastTickets)
    setFilter(dataType)
    switch (dataType) {
      case 'usedPastTickets':
        setTicketsData(usedPastTickets)
        setFilter(dataType)
        break
      case 'expiredPastTickets':
        setTicketsData(expiredPastTickets)
        setFilter(dataType)
        break
    }
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <View style={styles.Filters}>
        <FilterButtons
          filters={['Used', 'Expired']} toggleData={showFilterData}
        />
      </View>
      {isLoading ? <LoadProgress visible={true} /> : <List ticketsData={ticketsdata} tabName = 'Past' fetchData={fetch}/>}
    </SafeAreaView>
  )
})
