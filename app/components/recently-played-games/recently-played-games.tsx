import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { useStores } from '@models'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { GAME_LIST_TYPE } from '@constants'

import { CustomTouchableOpacity, CustomText } from '../custom-native-components'
import { CustomHorizontalList } from '../custom-horizontal-list'
import { CashGameListItem } from '../game-list/cash-games/cash-game-list-item/cash-game-list-item'

import { makeStyles } from './recently-played-games.styles'

interface SngListCompactProps {
  showCustomScrollbar?: boolean
  sngList?: any
}

const FooterComponent = (props: any) => {
  const { styles, onPress } = props

  return (
    <CustomTouchableOpacity style={styles.FooterContainer} onPress={onPress}>
      <CustomText style={styles.FooterText}>More Cash Games</CustomText>
      <View style={styles.FooterContainerButton}>
        <CustomText style={styles.FooterTextButton}>View All</CustomText>
      </View>
    </CustomTouchableOpacity>
  )
}

const recentlyPlayedCache = {}

export const RecentlyPlayedGames: FunctionComponent<SngListCompactProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()
  const isFocused = useIsFocused()
  const [isFetching, setIsFetching] = useState(true)
  const isInitialDataFetched = useRef(false)

  const { list } = store.HomeCashGamesGroupsStore
  const { recentlyPlayedCashGames } = store.PokerTables

  const {
    showCustomScrollbar = true,
  } = props

  useEffect(() => {
    (async () => {
      if (isFocused && store.isLobbyConnected) {
        if (!isInitialDataFetched.current) {
          setIsFetching(true)
        }
        await store.HomeCashGamesGroupsStore.fetch(GAME_LIST_TYPE.CASH_GAME)
        if (!isInitialDataFetched.current) {
          setIsFetching(false)
          isInitialDataFetched.current = true
        }
      }
    })()
  }, [store.isLobbyConnected, isFocused])

  const onViewAll = () => {
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
  }

  const onPress = useRef((item) => {
    trackCustomEventFirebase(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, store.AuthStore,
      {
        ...item
      },
    )
    navigation.navigate('HomeCashGamesItemModal', { item })
  }).current

  const renderRecentlyPlayedItem = useCallback(({ item: cashGamesItem }) => {
    const recentlyPlayedItem = {
      bigBlind: cashGamesItem.bigBlind,
      coinType: 1,
      id: 0,
      gameId: cashGamesItem.gameType,
      listType: GAME_LIST_TYPE.CASH_GAME,
      minBuyIn: 0,
      playersCount: 0,
      smallBlind: cashGamesItem.smallBlind
    }
    const cacheKey = `${cashGamesItem.gameType}-${cashGamesItem.smallBlind}-${cashGamesItem.bigBlind}`

    const realCashGamesItem = list?.find(item => {
      return (
        (item.gameId === cashGamesItem.gameType) &&
        (item.smallBlind === cashGamesItem.smallBlind) &&
        (item.bigBlind === cashGamesItem.bigBlind)
      )
    })
    if (realCashGamesItem) {
      recentlyPlayedItem.minBuyIn = realCashGamesItem.minBuyIn
      recentlyPlayedItem.playersCount = realCashGamesItem.playersCount
    } else {
      recentlyPlayedItem.minBuyIn = recentlyPlayedCache[cacheKey]?.minBuyIn || 0
      recentlyPlayedItem.playersCount = recentlyPlayedCache[cacheKey]?.playersCount || 0
    }

    recentlyPlayedCache[cacheKey] = recentlyPlayedItem

    return (
      <CashGameListItem
        key={`${recentlyPlayedItem.gameId}-${recentlyPlayedItem.bigBlind}-${recentlyPlayedItem.smallBlind}`}
        item={recentlyPlayedItem}
        isPlaceholder={false}
        onPress={onPress}
        isLoading={isFetching && !recentlyPlayedItem.minBuyIn}
        isRecentlyPlayed={true}
      />
    )
  }, [list, isFetching])

  const slicedRecentlyPlayedCashGames = recentlyPlayedCashGames?.slice(0, 5) || []
  if (!slicedRecentlyPlayedCashGames.length)
    return null
  else if (slicedRecentlyPlayedCashGames.length === 1) {
    return (
      renderRecentlyPlayedItem({ item: slicedRecentlyPlayedCashGames[0] })
    )
  }

  return (
    <CustomHorizontalList
      keyExtractor={(item, index) => (`${String('RECENTLY_PLAYED')}-${String(index)}`)}
      containerStyle={styles.SectionBannerContainer}
      contentContainerStyle={styles.RecentlyPlayedScrollableView}
      scrollEnabled={slicedRecentlyPlayedCashGames.length > 1}
      data={slicedRecentlyPlayedCashGames}
      renderItem={renderRecentlyPlayedItem}
      ListFooterComponent={<FooterComponent styles={styles} onPress={onViewAll}/>}
      showIndicator={showCustomScrollbar}
    />
  )
})
