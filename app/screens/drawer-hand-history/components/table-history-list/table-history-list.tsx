import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { Filter, LoadProgress, CustomFlashList } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { API_GAME_TYPES } from '@constants'

import { CashGameItem } from '../cash-game-list-item'
import { TournamentListItem } from '../tournament-list-item'

import { makeStyles } from './table-history-list.styles'
import { trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { OFPGameItem } from '../open-face-poker-game-list-item'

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
    if (gameType === API_GAME_TYPES.OFP) {
      trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_SESSION_HAND_CLICKED, store.AuthStore, {
        point_value: item.pointValue,
        total_buyin: item.totalBuyIn,
        game_type: gameType,
        internalRefNo: item.internalRefNo,
      })
      navigation.navigate('OFPDrawerHandHistorySession', { item })
    } else {
      trackCustomEventFirebase(TRACK_EVENTS.MY_PROFILE_HAND_HISTORY_HAND_SESSION_CLICKED, store.AuthStore, {
        big_blind: item.blinds?.split?.('/')?.[1],
        list_type: gameType,
        game_type: item.miniGamesTypeId,
        buyin: item.buyIn,
      })
      navigation.navigate('DrawerHandHistorySession', { item })
    }
  }).current

  const onEndReached = () => {
    if (store.GamingHistoryStore.totalRecords[gameType] > tableHistory?.length) {
      if (gameType === API_GAME_TYPES.OFP) {
        store.GamingHistoryStore.getOFPLobbyHistory(gameType, true)
      } else {
        store.GamingHistoryStore.getTableHistory(gameType, true)
      }
    }
  }

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    if (gameType === API_GAME_TYPES.OFP) {
      await store.GamingHistoryStore.getOFPLobbyHistory(gameType)
    } else {
      await store.GamingHistoryStore.getTableHistory(gameType)
    }
    setRefreshing(false)
  }).current

  useEffect(() => {
    (async () => {
      setLoading(true)
      if (gameType === API_GAME_TYPES.OFP) {
        await store.GamingHistoryStore.getOFPLobbyHistory(gameType)
      } else {
        await store.GamingHistoryStore.getTableHistory(gameType)
      }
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
        return <CashGameItem {...item} onItemPress={() => onItemPress(item)} />
      }
      case API_GAME_TYPES.TOURNAMENT: {
        return <TournamentListItem {...item} onItemPress={() => onItemPress(item)} />
      }
      case API_GAME_TYPES.OFP: {
        return <OFPGameItem {...item} onItemPress={() => onItemPress(item)} />
      }
    }
    return null
  }).current

  const onFilterSelect = useRef((selectedKey) => {
    trackCustomEventFirebase(TRACK_EVENTS.MY_PROFILE_HAND_HISTORY_FILTER_APPLIED, store.AuthStore, {
      filters: selectedKey,
      list_type: gameType,
    })
    store.GamingHistoryStore.setFilter(gameType, selectedKey)
  }).current

  return (
    <View style={styles.FullFlex}>
      <Filter
        filterList={Object.values(store.GamingHistoryStore.filters)}
        selectedFilter={store.GamingHistoryStore.selectedFilters[gameType]}
        onChange={onFilterSelect}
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
          onEndReachedThreshold={0.5}
          emptyListTitle={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
          emptyListMessage={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
        />
      )}
    </View>
  )
})
