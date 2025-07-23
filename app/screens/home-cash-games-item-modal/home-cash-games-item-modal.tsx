import {
  CashGameListLeaderboardItem,
  CashGameTableListFlashItem,
  CashGameTableListItem,
  CashGameTableListItemOld,
  CustomFastText,
  CustomImage,
  CustomScrollView,
  CustomTouchableOpacity,
  CustomView,
  FilterButton,
  Icon,
  IFilterButtonRef,
  LoadProgressV2,
  onPressCashGamesFeaturesInfo,
  ReanimatedFlatList,
  ScreenHeader
} from '@components'
import { CASH_TABLES_FILTERS_WITHOUT_BOMB_POT, CASH_TABLES_FILTERS, COIN_TYPE, GAME_LIST_TYPE, GameVariants, LOBBY_ID, RIT_RUN_ID, CASH_TABLES_FILTERS_WITHOUT_BOMB_POT_OLD, CASH_TABLES_FILTERS_OLD } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { AppHaptics, convertNumberToCommasKLC, GameLobbyUtils, images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FadeInDown } from 'react-native-reanimated'

import { QuickJoin } from './components'

import { makeStyles } from './home-cash-games-item-modal.styles'
import { getImage, ImageType } from '@assets'

interface CashGamesModalProps {
  route: {
    params: {
      item: CashGameGroupType
      gameType?: number
    }
  }
}

export const HomeCashGamesItemModal: React.FunctionComponent<CashGamesModalProps> = observer((props) => {
  const { item: cashGameGroup, gameType = 1 } = props.route.params
  const { gameId, newGameEngine, listType } = cashGameGroup || {}

  const store = useStores()
  const isInteractiveRitEnabled = store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled
  const { isEvCashoutEnabled } = store.AppStaticConfigStore?.evCashoutConfig || {}

  const { flashGameList } = store.HomeCashGamesGroupsStore
  const { filteredList, filterDetails, isLoading } = store.HomeCashGamesTables

  const flashItem = flashGameList?.find(
    (item: CashGameGroupType) =>
      item.bigBlind === cashGameGroup.bigBlind && item.gameId === cashGameGroup.gameId && item.coinTypeId === cashGameGroup.coinTypeId
  )

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const openTablesRoomIds = store.PokerTables.openTablesRoomIds
  const isPractice = cashGameGroup.coinTypeId == COIN_TYPE.PRACTICE

  const [isFetchingData, setFetchingData] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const buttonsRef = useRef<(IFilterButtonRef | null)[]>(CASH_TABLES_FILTERS.map(() => null)).current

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

  const fetchNGEListing = useCallback(async (refresh: boolean = false) => {
    const loaderSetter = refresh ? setIsRefreshing : setFetchingData
    loaderSetter(true)
    const isAllInFold = cashGameGroup.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
    CASH_TABLES_FILTERS.map((filter, index) => buttonsRef[index]?.toggleFilter(filterDetails[filter.key] ? 1 : 0))
    if (cashGameGroup.onlyBombPot) {
      store.HomeCashGamesTables.getTableListForConfigs(cashGameGroup.configIds, cashGameGroup.lobbyId)
    } else if (isAllInFold) {
      await store.HomeCashGamesTables.getTableList(cashGameGroup.configId, cashGameGroup.lobbyId)
    } else {
      await store.HomeCashGamesTables.getCashTableList(cashGameGroup.smallBlind, cashGameGroup.bigBlind, cashGameGroup.gameId, cashGameGroup.coinType)
    }
    loaderSetter(false)
  }, [cashGameGroup])

  const fetchOGEListing = useCallback(async (refresh: boolean = false) => {
    const loaderSetter = refresh ? setIsRefreshing : setFetchingData
    loaderSetter(true)
    await store.HomeCashGamesTables.getCashGameTableList(cashGameGroup.gameId, gameType, cashGameGroup.coinType, cashGameGroup.bigBlind)
    loaderSetter(false)
  }, [cashGameGroup.bigBlind, cashGameGroup.coinType, cashGameGroup.gameId, gameType])

  const fetchListing = useMemo(() => cashGameGroup.newGameEngine ? fetchNGEListing : fetchOGEListing, [cashGameGroup.newGameEngine, fetchNGEListing, fetchOGEListing])

  useEffect(() => {
    if (store.isLobbyConnected && !cashGameGroup.newGameEngine) {
      fetchListing()
    }
  }, [store.isLobbyConnected])

  useEffect(() => {
    if (cashGameGroup.newGameEngine) {
      fetchListing()
    }
    return (): void => {
      store.HomeCashGamesTables.clearList()
    }
  }, [])

  const renderItem = ({ item }): JSX.Element => {
    const isOpenTable = openTablesRoomIds.includes(item.roomId)
    const onPress = (): void => onItemPress(item)

    if (!isInteractiveRitEnabled) {
      return (
        <CashGameTableListItemOld
          onPress={onPress}
          isOpenTable={isOpenTable}
          isTurbo={item?.isTurbo}
          maxPlayersCount={item.maxPlayersCount}
          averageStackValue={item.averageStack}
          runItTwice={newGameEngine ? item.isRit : item.runItTwice}
          isAnonymous={item.isAnonymous}
          minBuyIn={item?.minBuyIn}
          currentPlayersCount={item.currentPlayersCount}
          tableId={item?.roomId}
          isBombPot={item?.isBombpot}
          isFixedBombPot={item?.isFixedHandBombpot}
        />
      )
    }

    return (
      <CashGameTableListItem
        onPress={onPress}
        isOpenTable={isOpenTable}
        isTurbo={item?.isTurbo}
        maxPlayersCount={item.maxPlayersCount}
        averageStackValue={item.averageStack}
        runItTwice={newGameEngine ? item.isRit : item.runItTwice}
        runItTwicePlusOne={item.runId === RIT_RUN_ID.RunItTwoPlusOne}
        runItOnce={item.runId === null}
        isAnonymous={item.isAnonymous}
        minBuyIn={item?.minBuyIn}
        currentPlayersCount={item.currentPlayersCount}
        roomId={item?.roomId}
        isDoubleBoard={item?.isDoubleBoard}
        isBombPot={item?.isBombpot}
        iRitOptions={item?.iRitOptions}
        isFixedBombPot={item?.isFixedHandBombpot}
        fixedHandsFrequency={item?.handsInBombpot}
        isBombPotAndDoubleBoard={item?.bombpotInducesDoubleBoard}
        isEvChopAllowed={item?.isEVChopAllowed}
      />
    )
  }

  const RightComponent = useMemo(() => (
    <CustomTouchableOpacity onPress={onPressCashGamesFeaturesInfo} style={styles.RightContainer}>
      <Icon name={'info-icon-cashier'} size={24} color={colors.palette.white} />
    </CustomTouchableOpacity>
  ), [filteredList])

  const RightComponentOld = useMemo(() => (
    <CustomTouchableOpacity onPress={onPressCashGamesFeaturesInfo} style={styles.RightContainer}>
      {filteredList?.length
        ? (
          <CustomFastText style={styles.TableCount}>{`${filteredList.length} table${filteredList.length > 1 ? 's' : ''}`}</CustomFastText>
        )
        : null}
      <Icon name={'info-icon-cashier'} size={21} color={colors.palette.white} />
    </CustomTouchableOpacity>
  ), [filteredList])

  const ListEmptyComponent = useMemo(() => (
    <CustomView style={styles.EmptyList}>
      <CustomFastText style={styles.TextCaption}>
        All tables for your selected stakes are occupied, but should be available soon. How about a few hands at other stakes?
      </CustomFastText>
    </CustomView>
  ), [])

  const ListHeaderComponent = useMemo(() => {
    if (flashItem) {
      const onPress = (): void => GameLobbyUtils.onCashItemPress(flashItem, GAME_LIST_TYPE.ZOOM_GAME, '')
      return (
        <>
          {isPractice ? null : <CashGameListLeaderboardItem cashGame={cashGameGroup} />}
          <CashGameTableListFlashItem item={flashItem} onPress={onPress} />
        </>
      )
    }
    return isPractice ? null : <CashGameListLeaderboardItem cashGame={cashGameGroup} />
  }, [flashItem, isPractice])

  const ListFooterComponent = useMemo(() => <CustomView style={styles.FooterContainer} />, [])

  const onRefresh = useCallback(() => {
    fetchListing(true)
  }, [fetchListing])

  const TableListing = useMemo(() => {
    if (isFetchingData) {
      return <LoadProgressV2 />
    }
    return (
      <ReanimatedFlatList
        contentContainerStyle={[styles.FlatListContainer, !filteredList?.length && styles.FlatListContainerHeight]}
        data={filteredList}
        bounces={true}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        showsVerticalScrollIndicator={false}
        overScrollMode={'always'}
        renderItem={renderItem}
        ListHeaderComponent={ListHeaderComponent}
        ListFooterComponent={ListFooterComponent}
        keyExtractor={(item) => String(item.id)}
        extraData={cashGameGroup}
        ListEmptyComponent={ListEmptyComponent}
        initialNumToRender={10}
        entering={FadeInDown}
      />
    )
  }, [filteredList, isLoading, isFetchingData, isRefreshing, onRefresh])

  const FiltersContainer = useMemo(() => {
    const filters = (cashGameGroup.onlyBombPot || isPractice || !store.AppStateStore.isBombPotEnabled) ? CASH_TABLES_FILTERS_WITHOUT_BOMB_POT : CASH_TABLES_FILTERS
    return (
      <CustomScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        <CustomView style={styles.FilterButtonContainer}>
          {filters.map(({ icon, title, key }, index) => {
            if (key === 'evCashout' && !isEvCashoutEnabled) return null
            return (
              <FilterButton
                ref={(ref) => (buttonsRef[index] = ref)}
                key={'button-' + index}
                title={title}
                filterKey={key}
                onPress={() => onFilterButtonPress(key, index)}
                totalFilterCount={0}
                iconPosition={'right'}
                icon={getImage(icon as ImageType)}
                iconStyle={styles.IconStyle}
                isInitialSelected={store.HomeCashGamesTables.filterDetails[key]}
              />
            )

          })}
        </CustomView>
      </CustomScrollView>
    )
  }, [])

  const FiltersContainerOld = useMemo(() => {
    const filters = (cashGameGroup.onlyBombPot || isPractice || !store.AppStateStore.isBombPotEnabled) ? CASH_TABLES_FILTERS_WITHOUT_BOMB_POT_OLD : CASH_TABLES_FILTERS_OLD
    return (
      <CustomScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.FilterButtonContainer}>
        {filters.map(({ title, key }, index) => (
          <FilterButton
            ref={(ref) => (buttonsRef[index] = ref)}
            key={'button-' + index}
            title={title}
            filterKey={key}
            onPress={() => onFilterButtonPress(key, index)}
            totalFilterCount={0}
            iconPosition={'right'}
            isInitialSelected={store.HomeCashGamesTables.filterDetails[key]}
          />
        ))}
      </CustomScrollView>
    )
  }, [])

  const ModalHeader = useMemo(() => {
    const totalPlayersCount = Number(cashGameGroup?.playersCount || 0) + Number(cashGameGroup?.flashItemPlayersCount || 0)
    return (
      <CustomView style={styles.ModalHeader}>
        <CustomView style={styles.ModalHeaderContainer}>
          <CustomView style={styles.ModalHeaderContentContainer}>
            <CustomView style={styles.ModalHeaderContent}>
              <CustomView style={styles.ModalHeaderContentValues}>
                <CustomImage contentFit={'contain'} source={images.image_games_chip} style={styles.ContentIconSvg} />
                <CustomFastText style={styles.ContentValue}>
                  {cashGameGroup && convertNumberToCommasKLC(cashGameGroup.smallBlind, true, false, false, false)}/
                  {cashGameGroup && convertNumberToCommasKLC(cashGameGroup.bigBlind, true, false, false, false)}
                </CustomFastText>
              </CustomView>
              <CustomFastText style={styles.ContentText}>Blinds</CustomFastText>
            </CustomView>
          </CustomView>
          <CustomView style={[styles.ModalHeaderContentContainer, styles.CenterContentContainer]}>
            <CustomView style={styles.ModalHeaderContentValues}>
              <CustomImage contentFit={'contain'} source={images.image_games_tournament_players} style={styles.ContentIconSvg} />
              <CustomFastText style={styles.ContentValue}>{totalPlayersCount}</CustomFastText>
            </CustomView>
            <CustomFastText style={styles.ContentText}>Playing</CustomFastText>
          </CustomView>
          <CustomView style={[styles.ModalHeaderContentContainer, styles.RightContentContainer]}>
            <CustomView style={styles.ModalHeaderContent}>
              <CustomView style={styles.ModalHeaderContentValues}>
                <CustomImage contentFit={'contain'} source={images.image_desk_1} style={styles.TableIcon} />
                <CustomFastText style={styles.ContentValue}>
                  {filteredList?.length}
                </CustomFastText>
              </CustomView>
              <CustomFastText style={styles.ContentText}>Table{`${filteredList.length === 1 ? '' : 's'}`}</CustomFastText>
            </CustomView>
          </CustomView>
        </CustomView>
        {FiltersContainer}
      </CustomView>
    )
  }, [isDark, filteredList?.length, isInteractiveRitEnabled])

  const ModalHeaderOld = useMemo(() => {
    const totalPlayersCount = Number(cashGameGroup?.playersCount || 0) + Number(cashGameGroup?.flashItemPlayersCount || 0)
    return (
      <CustomView style={styles.ModalHeader}>
        <CustomView style={styles.ModalHeaderContainer}>
          <CustomView style={styles.ModalHeaderContent}>
            <CustomView style={styles.ModalHeaderContentValues}>
              <CustomImage source={images.image_games_chip} style={styles.ContentIconSvg} />
              <CustomFastText style={styles.ContentValue}>
                {cashGameGroup && convertNumberToCommasKLC(cashGameGroup.smallBlind, true, false, false, false)}/
                {cashGameGroup && convertNumberToCommasKLC(cashGameGroup.bigBlind, true, false, false, false)}
              </CustomFastText>
            </CustomView>
            <CustomFastText style={styles.ContentText}>Blinds</CustomFastText>
          </CustomView>
          <CustomView style={styles.ModalHeaderContent}>
            <CustomView style={styles.ModalHeaderContentValues}>
              <CustomImage source={images.image_games_tournament_players} style={styles.ContentIconSvg} />
              <CustomFastText style={styles.ContentValue}>{totalPlayersCount}</CustomFastText>
            </CustomView>
            <CustomFastText style={styles.ContentText}>Playing</CustomFastText>
          </CustomView>
          <CustomView style={styles.ModalHeaderContent}>
            <CustomView style={styles.ModalHeaderContentValues}>
              <CustomImage source={images.image_games_tournament_entry} style={styles.ContentIconSvg} />
              <CustomFastText style={styles.ContentValue}>
                {cashGameGroup && convertNumberToCommasKLC(cashGameGroup.minBuyIn, true, false, true)}
              </CustomFastText>
            </CustomView>
            <CustomFastText style={[styles.ContentText, styles.AlignSelf]}>Min Buy-in</CustomFastText>
          </CustomView>
        </CustomView>
        {FiltersContainerOld}
      </CustomView>
    )
  }, [isDark])

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader
        rightComponent={isInteractiveRitEnabled ? RightComponent : RightComponentOld}
        title={gameTitle}
        containerStyle={styles.HeaderContainer}
        titleStyle={styles.CenterComponentText}
      />
      {isInteractiveRitEnabled ? ModalHeader : ModalHeaderOld}
      <QuickJoin item={cashGameGroup} />
      {TableListing}
    </CustomView>
  )
})

HomeCashGamesItemModal.displayName = 'HomeCashGamesItemModal'
