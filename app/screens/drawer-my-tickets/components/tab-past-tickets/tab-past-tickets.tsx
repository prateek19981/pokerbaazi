import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, FlatList, Animated, TouchableOpacity, Image, InteractionManager } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CardView, InfoButton, InternetError, LoadProgress, ScreenHeader, useToaster } from '@components'
import { useNavigation } from '@react-navigation/native'
import { styles } from '../tab-past-tickets/tab-past-tickets.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, Icon } from '@theme'
import { List } from '../list/list'
import { FilterButtons } from '../filter-buttons/filter-buttons'
import { useStores } from '@models'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../../models"

const ScreenID = 'TabPastTickets'

export interface TabPastTicketsProps {}

export const TabPastTickets: React.FunctionComponent<TabPastTicketsProps> = props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  const { getUserTickets, pastTickets, usedPastTickets, expiredPastTickets } = rootStore.UserTicketsStore
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState([])
  const [filter, setFilter] = useState('')

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserTicketsStore)

  const fetch = async () => {
    await getUserTickets(ScreenID, 'past', 0, 50)
    if (filter === 'usedPastTickets') {
      setData(usedPastTickets)
    } else if (filter === 'expiredPastTickets') {
      setData(expiredPastTickets)
    } else {
      setData(pastTickets)
    }
  }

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
    setData(pastTickets)
    setFilter(dataType)
    switch (dataType) {
      case 'usedPastTickets':
        setData(usedPastTickets)
        setFilter(dataType)
        break
      case 'expiredPastTickets':
        setData(expiredPastTickets)
        setFilter(dataType)
        break
    }
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <View style={{ marginLeft: 20, marginTop: 20, marginBottom: 5 }}>
        <FilterButtons
          filters={['Used', 'Expired']} toggleData={showFilterData}
        />
      </View>
      {isLoading ? <LoadProgress visible={true} /> : <List ticketsData={data} tabName = 'Past' fetchData={fetch}/>}
    </SafeAreaView>
  )
}
