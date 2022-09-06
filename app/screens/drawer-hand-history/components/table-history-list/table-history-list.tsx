import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { Filter, LoadProgress, CustomFlashList } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { API_GAME_TYPES } from '@constants'

import { CashGameItem } from '../cash-game-list-item/cash-game-list-item'
import { TournamentListItem } from '../tournament-list-item/tournament-list-item'

import { makeStyles } from './table-history-list.styles'
import { useNavigation } from '@react-navigation/native'

interface TableHistoryListProps {
  gameType: string
}

export const TableHistoryList = observer((props: TableHistoryListProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { gameType } = props

  const navigation = useNavigation()
  const store = useStores()

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setLoading] = useState(false)

  const tableHistory = store.GamingHistoryStore.tableHistory[gameType]
  const selectedFilter = store.GamingHistoryStore.selectedFilters[gameType]

  const onItemPress = useRef((item) => {
    navigation.navigate('DrawerHandHistorySession', { item })
  }).current

  const onEndReached = () => {
    if (store.GamingHistoryStore.totalRecords[gameType] > tableHistory.length) {
      store.GamingHistoryStore.getTableHistory(gameType, true)
    }
  }

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await store.GamingHistoryStore.getTableHistory(gameType)
    setRefreshing(false)
  }).current

  useEffect(() => {
    (async () => {
      setLoading(true)
      await store.GamingHistoryStore.getTableHistory(gameType)
      setLoading(false)
    })()
  }, [selectedFilter])

  useEffect(() => {
    return () => {
      store.GamingHistoryStore.resetFilter(gameType)
    }
  }, [])

  const renderItem = useRef(({ item }) => {
    switch (gameType) {
      case API_GAME_TYPES.CASH: {
        return <CashGameItem {...item} onItemPress={() => onItemPress(item)}/>
      }
      case API_GAME_TYPES.TOURNAMENT: {
        return <TournamentListItem {...item} onItemPress={() => onItemPress(item)}/>
      }
    }
    return null
  }).current

  return (
    <View style={styles.FullFlex}>
      <Filter
        filterList={Object.values(store.GamingHistoryStore.filters)}
        selectedFilter={store.GamingHistoryStore.selectedFilters[gameType]}
        onChange={(selectedKey) => store.GamingHistoryStore.setFilter(gameType, selectedKey)}
      />
      {isLoading && !isRefreshing ? (
        <LoadProgress visible={true} />
      ) : (
        <CustomFlashList
          isLoading={isLoading}
          data={tableHistory}
          renderItem={renderItem}
          isRefreshing={isRefreshing}
          onRefresh={onRefresh}
          onEndReached={onEndReached}
          emptyListTitle={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
          emptyListMessage={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
        />
      )}
    </View>
  )
})
