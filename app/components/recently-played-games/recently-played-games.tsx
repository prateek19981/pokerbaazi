import React, { FunctionComponent, ReactElement, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View, ViewStyle } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { useStores } from '@models'
import { GameLobbyUtils } from '@utils'
import { COIN_TYPE, GAME_LIST_TYPE, LOBBY_ID } from '@constants'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { CustomHorizontalList } from '../custom-horizontal-list'
import { CashGameListItem } from '../game-list/cash-games/cash-game-list-item/cash-game-list-item'

import { makeStyles } from './recently-played-games.styles'
import { AofGameListItem } from '../game-list'
import { CustomShimmerPlaceholder } from '../custom-shimmer-placeholder'
import { OpenFaceItem } from '../open-face-list'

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
  const { list: ofcList } = store.HomeOpenFaceGroupsStore
  const { recentlyPlayedCashGames } = store.PokerTables

  useEffect(() => {
    (async () => {
      if (isFocused) {
        if (!isInitialDataFetched.current) {
          setIsFetching(true)
        }
        if (recentlyPlayedCashGames?.length) {
          await GameLobbyUtils.fetchCashListing(true, store, GAME_LIST_TYPE.RECENTLY_PLAYED)
        }
        if (!isInitialDataFetched.current) {
          setIsFetching(false)
          isInitialDataFetched.current = true
        }
      }
    })()
  }, [store.HomeOpenFaceGroupsStore.isOFCOGEEnabled, isFocused, recentlyPlayedCashGames])

  const onViewAll = useRef(() => {
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
  }).current

  const onPress = useRef((item) => {
    if (item.lobbyId === LOBBY_ID.OPEN_FACE) {
      GameLobbyUtils.onOFCGroupItemPress(item, navigation)
    } else {
      GameLobbyUtils.onCashItemPress(item, navigation, store, GAME_LIST_TYPE.RECENTLY_PLAYED, from)
    }
  }).current

  const onLongPress = useRef((item) => {
    if (item.lobbyId === LOBBY_ID.OPEN_FACE) {
      GameLobbyUtils.onOFCGroupItemPress(item, navigation)
    } else {
      GameLobbyUtils.onCashItemLongPress(item, navigation, store, GAME_LIST_TYPE.RECENTLY_PLAYED, from)
    }
  }).current

  const renderRecentlyPlayedItem = useCallback(({ item: recentlyPlayedItem }) => {
    let GameListItem

    if (recentlyPlayedItem.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
      GameListItem = AofGameListItem
    } else if (recentlyPlayedItem.lobbyId === LOBBY_ID.OPEN_FACE) {
      GameListItem = OpenFaceItem
    } else {
      GameListItem = CashGameListItem
    }

    const key = `${recentlyPlayedItem.gameId || recentlyPlayedItem.fantasyGroupId}-${recentlyPlayedItem.bigBlind || recentlyPlayedItem.pointValue}-${recentlyPlayedItem.smallBlind || recentlyPlayedItem.pointValue}`

    return (
      <GameListItem
        key={key}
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
    let realCashGamesItem

    for (const recentlyPlayedItem of recentlyPlayedCashGames) {
      const cacheKey = `${recentlyPlayedItem.gameType}-${recentlyPlayedItem.smallBlind}-${recentlyPlayedItem.bigBlind}-${recentlyPlayedItem.lobbyId}`
      const isOFP = recentlyPlayedItem.lobbyId === LOBBY_ID.OPEN_FACE
      if (isOFP) {
        realCashGamesItem = ofcList?.find((item: OFCGameGroupType) => {
          return (
            item.fantasyGroupId === recentlyPlayedItem.gameType &&
            item.pointValue === recentlyPlayedItem.bigBlind &&
            item.coinType === COIN_TYPE.CASH
          )
        })
      } else {
        const isAof = recentlyPlayedItem.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
        const isFlash = recentlyPlayedItem.lobbyId === LOBBY_ID.ZOOM_GAME
        const list = isAof ? aofGameList : isFlash ? flashGameList : ringList

        realCashGamesItem = list?.find((item: CashGameGroupType) => {
          return (
            item.gameId === recentlyPlayedItem.gameType &&
            item.smallBlind === recentlyPlayedItem.smallBlind &&
            item.bigBlind === recentlyPlayedItem.bigBlind &&
            item.lobbyId === recentlyPlayedItem.lobbyId
          )
        })
      }

      if (realCashGamesItem) {
        recentlyPlayedCache[cacheKey] = realCashGamesItem
      }

      const item = realCashGamesItem || recentlyPlayedCache[cacheKey]

      if (item) result.push(item)
      if (result.length >= 5) break
    }

    return result

  }, [recentlyPlayedCache, recentlyPlayedCashGames, ringList, aofGameList, flashGameList, ofcList])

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
