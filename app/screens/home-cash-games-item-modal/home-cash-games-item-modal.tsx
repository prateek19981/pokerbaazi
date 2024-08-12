import { config } from '@config'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CashGameListLeaderboardItem,
  CashGameTableListFlashItem,
  CashGameTableListItem,
  CustomImage,
  CustomShimmerPlaceholder,
  CustomText,
  FilterButton,
  LoadProgress,
  ReanimatedFlatList,
  ScreenHeader
} from '@components'
import { CASH_TABLES_FILTERS, COIN_TYPE, GAME_LIST_TYPE, GameVariants, LOBBY_ID } from '@constants'
import { AppHaptics, convertNumberToCommasKLC, GameLobbyUtils, images } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { SVGS } from '@assets'
import { FadeInDown } from 'react-native-reanimated'

import { QuickJoin } from './components'

import { makeStyles } from './home-cash-games-item-modal.styles'

interface CashGamesModalProps {
  route: {
    params: {
      item: CashGameGroupType
      gameType?: number
    }
  }
}

const Loader = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return config.ENABLE_SHIMMER_PLACEHOLDER
    ? <CustomShimmerPlaceholder
      count={10}
      style={styles.ShimmerPlaceholder}
      containerStyle={styles.ShimmerPlaceholderContainer}
      incrementalDelay={0}
      duration={1500}
    />
    : <LoadProgress visible={true} />
}

export const HomeCashGamesItemModal: React.FunctionComponent<CashGamesModalProps> = observer(props => {
  const { item: cashGameGroup, gameType = 1 } = props.route.params
  const { gameId, newGameEngine, listType } = cashGameGroup || {}

  const store = useStores()

  const { flashGameList } = store.HomeCashGamesGroupsStore
  const { filteredList, filterDetails, isLoading } = store.HomeCashGamesTables

  const flashItem = flashGameList?.find((flashItem: CashGameTableType) => {
    return flashItem.bigBlind === cashGameGroup.bigBlind && flashItem.gameId === cashGameGroup.gameId && flashItem.coinTypeId === cashGameGroup.coinTypeId
  })

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const openTablesRoomIds = store.PokerTables.openTablesRoomIds
  const isPractice = cashGameGroup.coinTypeId == COIN_TYPE.PRACTICE

  const [isFetchingData, setFetchingData] = useState(true)

  const buttonsRef = useRef<any[]>(CASH_TABLES_FILTERS.map(() => null)).current

  const gameTitle = gameId ? GameVariants[gameId].toUpperCase() : ''

  const onItemPress = useCallback((item: CashGameTableType) => {
    GameLobbyUtils.onCashGameItemPress(item, gameTitle, listType)
  }, [gameTitle, listType])

  const onFilterButtonPress = useRef(async (key: string, index: number) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const currentValue = filterDetails[key]
    await buttonsRef[index]?.toggleFilter(currentValue ? 0 : 1)
    filterDetails.set(key, !currentValue)
  }).current

  useEffect(() => {
    (async () => {
      if (store.isLobbyConnected && !cashGameGroup.newGameEngine) {
        await store.HomeCashGamesTables.getCashGameTableList(cashGameGroup.gameId, gameType, cashGameGroup.coinType, cashGameGroup.bigBlind)
        setFetchingData(false)
      }
    })()
  }, [store.isLobbyConnected])

  useEffect(() => {
    if (cashGameGroup.newGameEngine) {
      (async () => {
        const isAllInFold = cashGameGroup.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
        CASH_TABLES_FILTERS.map((filter, index) => buttonsRef[index]?.toggleFilter(filterDetails[filter.key] ? 1 : 0))
        if (isAllInFold) {
          await store.HomeCashGamesTables.getTableList(cashGameGroup.configId, cashGameGroup.lobbyId)
        } else {
          await store.HomeCashGamesTables.getCashTableList(cashGameGroup.smallBlind, cashGameGroup.bigBlind, cashGameGroup.gameId, cashGameGroup.coinType)
        }
        setFetchingData(false)
      })()
    }
    return () => {
      store.HomeCashGamesTables.clearList()
    }
  }, [])

  const renderItem = ({ item }) => {
    const isOpenTable = openTablesRoomIds.includes(item.roomId)

    const onPress = () => onItemPress(item)

    return (
      <CashGameTableListItem
        onPress={onPress}
        isOpenTable={isOpenTable}
        isTurbo={item?.isTurbo}
        maxPlayersCount={item.maxPlayersCount}
        averageStackValue={item.averageStack}
        runItTwice={newGameEngine ? item.isRit : item.runItTwice}
        isAnonymous={item.isAnonymous}
        minBuyIn={item?.minBuyIn}
        currentPlayersCount={item.currentPlayersCount}
        tableId={item?.tableId}
      />
    )
  }

  const RightComponent = useMemo(() => (
    <CustomText style={styles.RightComponent}>
      {filteredList?.length ? `${filteredList.length} table${filteredList.length > 1 ? 's' : ''}` : ``}
    </CustomText>
  ), [filteredList])

  const ListEmptyComponent = useMemo(() => (
    <View style={styles.EmptyList}>
      <CustomText style={styles.TextCaption}>
        All tables for your selected stakes are occupied, but should be available soon. How about a few hands at other stakes?
      </CustomText>
    </View>
  ), [])

  const ListHeaderComponent = useMemo(() => {

    if (flashItem) {
      const onPress = () => GameLobbyUtils.onCashItemPress(flashItem, GAME_LIST_TYPE.ZOOM_GAME, '')
      return (
        <>
          {isPractice ? null : <CashGameListLeaderboardItem cashGame={cashGameGroup} />}
          <CashGameTableListFlashItem item={flashItem} onPress={onPress} />
        </>
      )
    }

    return isPractice ? null : <CashGameListLeaderboardItem cashGame={cashGameGroup} />

  }, [flashItem, isPractice])

  const ListFooterComponent = useMemo(() => (
    <View style={styles.FooterContainer} />
  ), [])

  const TableListing = useMemo(() => {
    if (!isLoading && !isFetchingData) {
      return (
        <ReanimatedFlatList
          contentContainerStyle={[styles.FlatListContainer, !filteredList?.length && styles.FlatListContainerHeight]}
          data={filteredList}
          bounces={true}
          scrollEnabled={!isLoading}
          showsVerticalScrollIndicator={false}
          overScrollMode={'always'}
          renderItem={renderItem}
          ListHeaderComponent={ListHeaderComponent}
          ListFooterComponent={ListFooterComponent}
          keyExtractor={item => String(item.id)}
          extraData={cashGameGroup}
          ListEmptyComponent={ListEmptyComponent}
          initialNumToRender={10}
          entering={FadeInDown}
        />
      )
    }
    return <Loader />
  }, [filteredList, isLoading, isFetchingData])

  const FiltersContainer = useMemo(() => {
    return CASH_TABLES_FILTERS.length ? (
      <View style={styles.FilterButtonContainer}>
        {CASH_TABLES_FILTERS.map(({ title, key }, index) => {
          return (
            <FilterButton
              ref={(ref) => (buttonsRef[index] = ref)}
              key={'button-' + index}
              title={title}
              filterKey={key}
              onPress={() => onFilterButtonPress(key, index) }
              totalFilterCount={0}
              iconPosition={'right'}
              isInitialSelected={store.HomeCashGamesTables.filterDetails[key]}
            />
          )
        })}
      </View>
    ) : null
  }, [])

  const ModalHeader = useMemo(() => {
    const totalPlayersCount = Number(cashGameGroup?.playersCount || 0) + Number(cashGameGroup?.flashItemPlayersCount || 0)
    return (
      <View style={styles.ModalHeader}>
        <View style={styles.ModalHeaderContainer}>
          <View style={styles.ModalHeaderContent}>
            <View style={styles.ModalHeaderContentValues}>
              <CustomImage source={images['image_games_chip']} style={styles.ContentIconSvg}/>
              <CustomText style={styles.ContentValue}>
                {cashGameGroup && convertNumberToCommasKLC(cashGameGroup.smallBlind, true, false, false, false)}/{cashGameGroup && convertNumberToCommasKLC(cashGameGroup.bigBlind, true, false, false, false)}
              </CustomText>
            </View>
            <CustomText style={styles.ContentText}>Blinds</CustomText>
          </View>
          <View style={styles.ModalHeaderContent}>
            <View style={styles.ModalHeaderContentValues}>
              <SVGS.Player width={14} height={14} style={styles.ContentIconSvg} />
              <CustomText style={styles.ContentValue}>{totalPlayersCount}</CustomText>
            </View>
            <CustomText style={styles.ContentText}>Playing</CustomText>
          </View>
          <View style={styles.ModalHeaderContent}>
            <View style={styles.ModalHeaderContentValues}>
              <SVGS.Money width={14} height={14} style={styles.ContentIconSvg} />
              <CustomText style={styles.ContentValue}>{cashGameGroup && convertNumberToCommasKLC(cashGameGroup.minBuyIn, true, false, true)}</CustomText>
            </View>
            <CustomText style={[styles.ContentText, styles.AlignSelf]}>Min Buy-in</CustomText>
          </View>
        </View>
        {FiltersContainer}
      </View>
    )
  }, [isDark])

  return (
    <View style={styles.Container}>
      <ScreenHeader rightComponent={RightComponent} title={gameTitle} containerStyle={styles.HeaderContainer} titleStyle={styles.CenterComponentText} />
      {ModalHeader}
      <QuickJoin item={cashGameGroup} />
      {TableListing}
    </View>
  )
})
