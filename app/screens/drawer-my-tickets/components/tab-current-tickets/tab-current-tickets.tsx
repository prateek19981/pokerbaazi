import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, FlatList, Animated, TouchableOpacity, Image, InteractionManager } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CardView, InfoButton, InternetError, LoadProgress, ScreenHeader, useToaster } from '@components'
import { styles } from '../tab-current-tickets/tab-current-tickets.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, Icon } from '@theme'
import { List } from '../list/list'
import { useStores } from '@models'
import { is } from 'ramda'

const ScreenID = 'TabCurrentTickets'

export interface TabCurrentTicketsProps {}

export const TabCurrentTickets: React.FunctionComponent<TabCurrentTicketsProps> = observer(props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  const { tournaments, getUserTickets } = rootStore.UserTicketsStore
  const [isLoading, setIsLoading] = useState(true)
  const [tournamentsData, setTournamentsData] = useState([])

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserTicketsStore)

  const fetch = useCallback(async () => {
    await getUserTickets(ScreenID, 'upcoming', 0, 50)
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
    return () => task.cancel()
  }, [])

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      {isLoading ? <LoadProgress visible={true} /> : <List ticketsData={tournamentsData} fetchData={fetch}/>}
    </SafeAreaView>
  )
})
