import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View } from 'react-native'
import {useNavigation } from '@react-navigation/native'

import { LoadProgress } from '@components'
import { useStores } from '@models'

import { FilterButtons, List } from '../'
import { makeStyles } from './tab-past-tickets.styles'
import { useTheme } from '@theme'

const screenId = 'TabPastTickets'
interface TabPastTicketsProps {
  route?: {
    params?: {
      isRefundableTab: boolean
    }
  }
}
export const TabPastTickets: React.FunctionComponent<TabPastTicketsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const  {isRefundableTab = false} = props?.route?.params || {}
  const navigation = useNavigation()
  const store = useStores()
  const { totalPastRecords, pastTickets, showFilters } = store.UserTicketsStore

  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState('pastTickets')

  const fetchTickets = useCallback(async (tab = 'past', offset = 0, ticketType = '') => {
    await store.UserTicketsStore.getUserTickets(screenId, tab, offset, ticketType)
  }, [])

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchTickets('past', 0, 'pastTickets')
      setIsLoading(false)
    })()
    return (): void => {
      store.UserTicketsStore.resetData()
    }
  }, [])

  const showFilterData = useCallback(async (dataType) => {
    setFilter(dataType)
    setIsLoading(true)
    await fetchTickets('past', 0, dataType)
    setIsLoading(false)
  }, [setIsLoading, setFilter])

  useEffect( () => {
    if (isRefundableTab){
      (async () => {
        setIsLoading(true)
        await fetchTickets('past', 0, 'pastTickets')
        setIsLoading(false)
        navigation.setParams({isRefundableTab: false})
      })()
    }
  }, [isRefundableTab])

  return (
    <View style={styles.Container}>
      {
        showFilters
          ? (
            <View style={styles.Filters}>
              <FilterButtons filters={['Used', 'Expired', 'Refunded']} toggleData={showFilterData} />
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
