import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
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
import { AofGameListItem, FlashGameListItem } from '../game-list'
import { CustomShimmerPlaceholder } from '../custom-shimmer-placeholder'
import { AOFModalBuyIn, LobbyBuyInModal } from '../../screens/home-cash-games/components'
import { Portal } from '@gorhom/portal'

interface RecentlyPlayedGamesProps {
  showCustomScrollbar?: boolean
  from?: string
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
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()
  const isFocused = useIsFocused()
  const [isFetching, setIsFetching] = useState(true)
  const isInitialDataFetched = useRef(false)

  const buyInModalRef = useRef(null)
  const aofModalRef = useRef(null)

  const { ringList, aofGameList, flashGameList } = store.HomeCashGamesGroupsStore
  const { recentlyPlayedCashGames } = store.PokerTables

  const { showCustomScrollbar = true, from = 'HOME_SCREEN' } = props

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

  const onViewAll = () => {
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
  }

  const onPress = useRef((item) => {
    GameLobbyUtils.onCashItemPress(item, navigation, store, buyInModalRef, aofModalRef, GAME_LIST_TYPE.RECENTLY_PLAYED, from)
  }).current

  const onLongPress = useRef((item) => {
    GameLobbyUtils.onCashItemLongPress(item, navigation, store, buyInModalRef, aofModalRef, GAME_LIST_TYPE.RECENTLY_PLAYED, from)
  }).current

  const renderRecentlyPlayedItem = useCallback(({ item: recentlyPlayedItem }) => {
    const isAof = recentlyPlayedItem.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
    const isFlash = recentlyPlayedItem.lobbyId === LOBBY_ID.ZOOM_GAME
    const cacheKey = `${recentlyPlayedItem.gameType}-${recentlyPlayedItem.smallBlind}-${recentlyPlayedItem.bigBlind}`
    const list = isAof ? aofGameList : (isFlash ? flashGameList : ringList)
    const GameListItem = isAof
      ? AofGameListItem
      : isFlash ? FlashGameListItem : CashGameListItem

    const realCashGamesItem = list?.find(item => {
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

    if (!item) {
      return null
    }

    return (
      <GameListItem
        key={`${item.gameId}-${item.bigBlind}-${item.smallBlind}`}
        item={item}
        isPlaceholder={false}
        onPress={onPress}
        onLongPress={onLongPress}
        isLoading={isFetching}
        isRecentlyPlayed={true}
        containerStyle={isAof ? null : styles.CashGameItemContainer}
      />
    )
  }, [ringList, aofGameList, flashGameList, isFetching])

  const slicedRecentlyPlayedCashGames = recentlyPlayedCashGames?.slice(0, 5) || []
  if (!slicedRecentlyPlayedCashGames.length)
    return null
  else if (slicedRecentlyPlayedCashGames.length === 1) {
    return (
      <>
        {renderRecentlyPlayedItem({ item: slicedRecentlyPlayedCashGames[0] })}
        <Portal hostName={'LobbyBuyinModals'}>
          {isFocused
            ? <>
                <LobbyBuyInModal ref={buyInModalRef} />
                <AOFModalBuyIn ref={aofModalRef} />
              </>
            : null
          }
        </Portal>
      </>
    )
  }

  if (isFetching && !isInitialDataFetched.current) {
    return (
      <View style={styles.ShimmerPlaceholderContainer}>
        <CustomShimmerPlaceholder
          count={1}
          style={styles.ShimmerPlaceholder}
          incrementalDelay={0}
          duration={1500}
        />
      </View>
    )
  }

  return (
    <>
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
      <Portal hostName={'LobbyBuyinModals'}>
        {isFocused
          ? <>
              <LobbyBuyInModal ref={buyInModalRef} />
              <AOFModalBuyIn ref={aofModalRef} />
            </>
          : null
        }
      </Portal>
    </>
  )
})
