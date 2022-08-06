import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, FlatList, Text, View } from 'react-native'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { CustomScrollBar } from '../custom-scroll-bar'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { makeStyles } from './recently-played-games.styles'
import SectionRedirection from '../common-assets/section-redirection.svg'
import { AudioPlayer, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { GAME_LIST_TYPE } from '@constants'
import { CashGameListItem } from '../game-list/cash-games/cash-game-list-item/cash-game-list-item'

interface SngListCompactProps {
  showCustomScrollbar?: boolean
  sngList?: any
}

const FooterComponent = (props: any) => {
  const { styles, colors, onPress } = props

  return (
    <CustomTouchableOpacity style={styles.FooterContainer} onPress={onPress}>
      <Text style={styles.FooterText}>More Cash Games</Text>
      <View style={styles.FooterContainerButton}>
        <Text style={styles.FooterTextButton}>View All</Text>
      </View>
    </CustomTouchableOpacity>
  )
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)
const indicator = new Animated.Value(0)
const recentlyPlayedCache = {}

export const RecentlyPlayedGames: FunctionComponent<SngListCompactProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()
  const isFocused = useIsFocused()

  const { list } = store.HomeCashGamesGroupsStore
  const { recentlyPlayedCashGames } = store.PokerTables

  const {
    showCustomScrollbar = true,
  } = props

  useEffect(() => {
    (async () => {
      if (isFocused && store.isLobbyConnected) {
        await store.HomeCashGamesGroupsStore.fetch(GAME_LIST_TYPE.CASH_GAME)
      }
    })()
  }, [store.isLobbyConnected, isFocused])

  const onViewAll = () => {
    AudioPlayer.playClickSound()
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
    if (list.length) {
      const realCashGamesItem = list.find(item => {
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
    }

    recentlyPlayedCache[cacheKey] = recentlyPlayedItem

    return (
      <CashGameListItem
        key={`${recentlyPlayedItem.gameId}-${recentlyPlayedItem.bigBlind}-${recentlyPlayedItem.smallBlind}`}
        item={recentlyPlayedItem}
        isPlaceholder={false}
        onPress={onPress}
      />
    )
  }, [list])

  const [wholeWidth, setWholeWidth] = useState(0)
  const [visibleWidth, setVisibleWidth] = useState(0)

  const slicedRecentlyPlayedCashGames = recentlyPlayedCashGames?.slice(0, 5) || []
  if (!slicedRecentlyPlayedCashGames.length)
    return null
  else if (slicedRecentlyPlayedCashGames.length === 1) {
    return (
      renderRecentlyPlayedItem({ item: slicedRecentlyPlayedCashGames[0] })
    )
  }

  return (
    <View style={styles.SectionBannerContainer}>
      <AnimatedFlatList
        horizontal={true}
        keyExtractor={(item, index) => (`${String('RECENTLY_PLAYED')}-${String(index)}`)}
        contentContainerStyle={styles.RecentlyPlayedScrollableView}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        scrollEnabled={slicedRecentlyPlayedCashGames.length > 1}
        onContentSizeChange={showCustomScrollbar && ((width) => { setWholeWidth(width) })}
        onLayout={showCustomScrollbar && (({ nativeEvent: { layout: { width } } }) => setVisibleWidth(width))}
        scrollEventThrottle={16}
        onScroll={showCustomScrollbar && Animated.event(
          [{ nativeEvent: { contentOffset: { x: indicator } } }],
          {
            useNativeDriver: true
          }
        )}
        data={slicedRecentlyPlayedCashGames}
        renderItem={renderRecentlyPlayedItem}
        ListFooterComponent={<FooterComponent styles={styles} colors={colors} onPress={onViewAll}/>}
      />
      { showCustomScrollbar && (
        <CustomScrollBar
          indicator={indicator}
          visibleWidth={visibleWidth || 0}
          wholeWidth={wholeWidth || 1}
          containerWidth={50}
          indicatorWidth={15}
        />
      )}
    </View>
  )
})
