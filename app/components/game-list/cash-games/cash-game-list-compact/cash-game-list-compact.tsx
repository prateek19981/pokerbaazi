import React, { FunctionComponent, useCallback, useRef } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { GAME_LIST_TYPE } from '@constants'
import { useStores } from '@models'
import { countOccurrences, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { CashGameListItem } from '../../cash-games/cash-game-list-item/cash-game-list-item'
import { CustomHorizontalList } from '../../../custom-horizontal-list'
import { CustomText } from '../../../custom-native-components'

import { makeStyles } from './cash-game-list-compact.styles'

interface CashGameListCompactProps {
  showCustomScrollbar?: boolean
  onPress: FunctionType
  onLongPress: FunctionType
  gameListType: GAME_LIST_TYPE
}

export const CashGameListCompact: FunctionComponent<CashGameListCompactProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const {
    showCustomScrollbar = true,
    onPress,
    onLongPress,
    gameListType
  } = props

  const { list } = store.HomeCashGamesGroupsStore
  const { openTablesConfigIds } = store.PokerTables
  const { cashGameConfig } = store.AppStaticConfigStore

  const beginnerGameList = list.filter(item => {
    let isAllowed = false
    cashGameConfig?.beginnerTagInfo?.forEach(tag => {
      if (tag.bigBlind === item.bigBlind && tag.gameId === item.gameId) {
        isAllowed = true
      }
    })
    return isAllowed
  })
  beginnerGameList.sort((item1, item2) => item2.playersCount - item1.playersCount)

  const onItemPress = useRef((item) => {
    onPress && onPress(item)
    trackCustomEventFirebase(TRACK_EVENTS.BEGINNER_COMPACT_LIST_ITEM_CLICKED, store.AuthStore,
      {
        screenName: store.NavigationState.currentRouteName || "",
        bigBlind: item?.bigBlind || 0,
        smallBlind: item?.smallBlind || 0,
        playersCount: item?.playersCount || 0,
        coinTypeId: item?.coinTypeId || 0,
        gameId: item?.gameId || 0
      }
    )
  }).current

  const onItemLongPress = useRef((item) => {
    onLongPress && onLongPress(item)
    trackCustomEventFirebase(TRACK_EVENTS.BEGINNER_COMPACT_LIST_ITEM_CLICKED, store.AuthStore,
      {
        screenName: store.NavigationState.currentRouteName || "",
        bigBlind: item?.bigBlind || 0,
        smallBlind: item?.smallBlind || 0,
        playersCount: item?.playersCount || 0,
        coinTypeId: item?.coinTypeId || 0,
        gameId: item?.gameId || 0
      }
    )
  }).current

  const renderItem = useCallback(({ item }) => {
    return (
      <CashGameListItem
        item={item}
        isPlaceholder={false}
        onPress={onItemPress}
        onLongPress={onItemLongPress}
        gameListType={gameListType}
        activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}
      />
    )
  }, [beginnerGameList])

  if (!store?.AppStateStore?.isM0M3User || !cashGameConfig?.beginnerTagsEnabled || !beginnerGameList.length || gameListType === GAME_LIST_TYPE.PRACTICE_GAME) {
    return null
  }

  return (
    <View style={styles.SectionContainer}>
      <View style={[styles.SectionHeader, beginnerGameList?.length === 1 && styles.SectionHeaderSingle]}>
        <CustomText style={styles.SectionMainTitle}>Recommended for beginners</CustomText>
      </View>
      {
        beginnerGameList?.length === 1
          ? renderItem({ item: beginnerGameList[0] })
          : <CustomHorizontalList
              keyExtractor={(item, index) => (`BEGINNER-${String(index)}`)}
              containerStyle={styles.SectionBannerContainer}
              contentContainerStyle={styles.FlashScrollableView}
              scrollEnabled={beginnerGameList?.length > 1}
              data={beginnerGameList}
              renderItem={renderItem}
              showIndicator={beginnerGameList?.length > 1 ? showCustomScrollbar : false}
            />
      }
    </View>
  )
})
