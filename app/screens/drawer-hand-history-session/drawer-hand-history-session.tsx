import { CustomFlashList, CustomView, ScreenHeader } from '@components'
import { API_GAME_TYPES, HAND_HISTORY_FILTER_TYPES, HAND_SESSION_ITEM_HEIGHT } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useState } from 'react'
import { View } from 'react-native'
import { GAME_HISTORY_LOADER_VARIANT, GameHistoryLoader, WinningsFilter } from '../drawer-hand-history/components'
import { ListFooterComponent } from '../drawer-hand-history/components/list-footer/list-footer-loader'
import { HandItemCard } from './components'
import { SessionHeader } from './components/hand-history-session-header'

import { makeStyles } from './drawer-hand-history-session.styles'

const keyExtractor = (item: { handId: string }) => item.handId

interface DrawerHandHistorySessionProps {
  route: {
    params: {
      item: any
    }
  }
}
export const DrawerHandHistorySession = observer((props: DrawerHandHistorySessionProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setLoading] = useState<boolean>(true)
  const [isLoadingMore, setLoadingMore] = useState<boolean>(false)

  const { internalRef, gameType, totalNoOfHands, totalNoOfEntries } = props?.route?.params?.item || {}

  const { sessionData, sessionSelectedFilters } = store.GamingHistoryStore
  const { miniGamesTypeId, hands, bigBlind, totalRecords, tableId, gameVariant } = sessionData[internalRef] || {}

  const onHandItemPress = (handData: any, index: number) => {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_SESSION_HAND_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: gameType,
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: handData.handId
    })
    navigation.navigate('DrawerHandHistoryItemModal', { handData, internalRef, hands, index, tableId, miniGamesTypeId, gameVariant})
  }

  const onHandPlayPress = (index: any) => {
    const gameName = store.GamingHistoryStore.sessionData?.[internalRef]?.gameName ?? 'tournament'
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_HAND_SESSION_REPLAYER_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: gameType,
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: hands[index].handId
    })
    navigation.navigate('PokerTableReplayer', { index, handHistoryList: hands, isAPIHandHistory: true, tableId, gameName, miniGamesTypeId, isInteractiveRitEnabled: store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled })
  }

  const onEndReached = async () => {
    if (isLoadingMore) return
    if (hands?.length && totalRecords > hands?.length) {
      setLoadingMore(true)
      await store.GamingHistoryStore.getHandHistory(gameType, internalRef, true)
      setLoadingMore(false)
    }
  }

  useEffect(() => {
    (async () => {
      setLoading(true)
      await store.GamingHistoryStore.getHandHistory(gameType, internalRef)
      setLoading(false)
    })()
  }, [internalRef, sessionSelectedFilters])

  useEffect(() => () => {
    store.GamingHistoryStore.resetSessionFilter(gameType)
  }, [])

  const showHandPlayIcon = store.AppStaticConfigStore?.handReplayerConfig?.enabledForAPI

  const renderItem = useCallback(
    ({ item, index }) => (
      <HandItemCard
        data={item}
        showHandPlayIcon={showHandPlayIcon}
        onItemPress={() => onHandItemPress(item, index)}
        onHandPlayPress={() => onHandPlayPress(index)}
      />
    ),
    [hands, showHandPlayIcon]
  )

  const onWinningsFilterChange = (filterValue: boolean) => {
    store.GamingHistoryStore.setSessionFilter(gameType, HAND_HISTORY_FILTER_TYPES.SORT_BY, filterValue)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand History Session'} />
      {
        isLoading
          ? (
            <GameHistoryLoader variant={GAME_HISTORY_LOADER_VARIANT.HAND_HISTORY_SESSION} />
          )
          : (
            <>
              <SessionHeader totalNoOfEntries={totalNoOfEntries} totalNoOfHands={totalNoOfHands} internalRef={internalRef} gameType={gameType}/>
              {
                gameType === API_GAME_TYPES.CASH && hands?.length
                  ? <WinningsFilter
                    value={store.GamingHistoryStore.sessionSelectedFilters[gameType]?.sessionSortByWinningsHighToLow}
                    onValueChange={onWinningsFilterChange}
                  />
                  : <></>
              }
              <CustomView style = {styles.FlashListStyle}>
                <CustomFlashList
                  estimatedItemSize={HAND_SESSION_ITEM_HEIGHT}
                  data={hands}
                  renderItem={renderItem}
                  keyExtractor={keyExtractor}
                  contentContainerStyle={styles.FlatListContainer}
                  onEndReached={onEndReached}
                  ListFooterComponent={() => <ListFooterComponent isLoadingMore={isLoadingMore} indicatorColor={colors.palette.black}/>}/>
              </CustomView>
            </>
          )
      }
    </View>
  )
})
