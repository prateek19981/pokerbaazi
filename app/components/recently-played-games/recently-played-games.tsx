import React, { FunctionComponent, ReactElement, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View, ViewStyle } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { useStores } from '@models'
import { GameLobbyUtils } from '@utils'
import { GAME_LIST_TYPE, LOBBY_ID } from '@constants'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { CustomHorizontalList } from '../custom-horizontal-list'
import { CashGameListItem } from '../game-list/cash-games/cash-game-list-item/cash-game-list-item'

import { makeStyles } from './recently-played-games.styles'
import { AofGameListItem } from '../game-list'
import { CustomShimmerPlaceholder } from '../custom-shimmer-placeholder'

interface RecentlyPlayedGamesProps {
  showCustomScrollbar?: boolean
  from?: string
  HeaderComponent?: ReactElement
  containerStyle?: ViewStyle | ViewStyle[]
  PlotlineWidgetTop?: ReactElement
  PlotlineWidgetBottom?: ReactElement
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

export const RecentlyPlayedGames: FunctionComponent<RecentlyPlayedGamesProps> = observer((props) => {
  const { showCustomScrollbar = true, from = 'HOME_SCREEN', HeaderComponent, containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()

  const isFocused = useIsFocused()
  const [isFetching, setIsFetching] = useState(true)
  const isInitialDataFetched = useRef(false)

  const { ringList, aofGameList, flashGameList } = store.HomeCashGamesGroupsStore
  const { recentlyPlayedCashGames } = store.PokerTables

  useEffect(() => {
    (async () => {
      if (isFocused && store.isLobbyConnected) {
        if (!isInitialDataFetched.current) {
          setIsFetching(true)
        }
        await store.HomeCashGamesGroupsStore.fetch(GAME_LIST_TYPE.RECENTLY_PLAYED, true)
        if (!isInitialDataFetched.current) {
          setIsFetching(false)
          isInitialDataFetched.current = true
        }
      }
    })()
  }, [store.isLobbyConnected, isFocused])

  const onViewAll = useRef(() => {
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
  }).current

  const onPress = useRef((item) => {
    GameLobbyUtils.onCashItemPress(item, navigation, store, GAME_LIST_TYPE.RECENTLY_PLAYED, from)
  }).current

  const onLongPress = useRef((item) => {
    GameLobbyUtils.onCashItemLongPress(item, navigation, store, GAME_LIST_TYPE.RECENTLY_PLAYED, from)
  }).current

  const renderRecentlyPlayedItem = useCallback(({ item: recentlyPlayedItem }) => {
    const isAof = recentlyPlayedItem.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
    const GameListItem = isAof ? AofGameListItem : CashGameListItem

    return (
      <GameListItem
        key={`${recentlyPlayedItem.gameId}-${recentlyPlayedItem.bigBlind}-${recentlyPlayedItem.smallBlind}`}
        item={recentlyPlayedItem}
        isPlaceholder={false}
        onPress={onPress}
        onLongPress={onLongPress}
        isLoading={isFetching}
        isRecentlyPlayed={true}
        containerStyle={styles.CashGameItemContainer}
      />
    )
  }, [isFetching])

  const renderShimmer = useRef(() => (
      <CustomShimmerPlaceholder
        count={1}
        style={styles.ShimmerPlaceholder}
        incrementalDelay={0}
        duration={1500}
      />
  )).current

  const slicedRecentlyPlayedCashGames = useMemo(() => {
    const result = []

    for (const recentlyPlayedItem of recentlyPlayedCashGames) {
      const isAof = recentlyPlayedItem.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
      const isFlash = recentlyPlayedItem.lobbyId === LOBBY_ID.ZOOM_GAME
      const cacheKey = `${recentlyPlayedItem.gameType}-${recentlyPlayedItem.smallBlind}-${recentlyPlayedItem.bigBlind}`
      const list = isAof ? aofGameList : (isFlash ? flashGameList : ringList)

      const realCashGamesItem = list?.find((item: ObjectType) => {
        return (
          (item.gameId === recentlyPlayedItem.gameType) &&
          (item.smallBlind === recentlyPlayedItem.smallBlind) &&
          (item.bigBlind === recentlyPlayedItem.bigBlind) &&
          (item.lobbyId === recentlyPlayedItem.lobbyId)
        )
      })

      if (realCashGamesItem) {
        recentlyPlayedCache[cacheKey] = realCashGamesItem
      }

      const item = realCashGamesItem || recentlyPlayedCache[cacheKey]

      if (item) result.push(item)
      if (result.length >= 5) break
    }

    return result

  }, [recentlyPlayedCache, recentlyPlayedCashGames, ringList, aofGameList, flashGameList])

  const isShimmer = isFetching && !isInitialDataFetched.current

  if (!slicedRecentlyPlayedCashGames.length) {
    return null
  }

  return (
    <>
      {PlotlineWidgetTop}
      <View style={containerStyle}>
        {HeaderComponent}
        <CustomHorizontalList
          keyExtractor={(item, index) => (`${String('RECENTLY_PLAYED')}-${String(index)}`)}
          containerStyle={styles.SectionBannerContainer}
          contentContainerStyle={styles.RecentlyPlayedScrollableView}
          scrollEnabled={slicedRecentlyPlayedCashGames.length >= 1}
          data={isShimmer ? ['shimmer'] : slicedRecentlyPlayedCashGames}
          renderItem={isShimmer ? renderShimmer : renderRecentlyPlayedItem}
          ListFooterComponent={<FooterComponent styles={styles} onPress={onViewAll}/>}
          showIndicator={showCustomScrollbar}
        />
      </View>
      {PlotlineWidgetBottom}
    </>
  )
})
