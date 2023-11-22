import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Alert, FlatList, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CashGameTableListFlashItem, CashGameTableListItem, CustomImage, CustomText, ScreenHeader } from '@components'
import {
  AppHaptics,
  convertNumberToCommasKLC,
  Device,
  GameLobbyUtils,
  images,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackEventCleverTap
} from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { CASH_TABLES_FILTERS, GAME_LIST_TYPE, GameVariants, LOBBY_ID } from '@constants'

import PlayersIcon from '../../components/common-assets/tournament-players-icon.svg'
import EntryIcon from '../../components/common-assets/tournament-entry-icon.svg'
import { FilterButton } from '../../components/filter-buttons-new/filter-button'
import { QuickJoin } from './components/quick-join/quick-join'

import { makeStyles } from './home-cash-games-item-modal.styles'

interface CashGamesModalProps {
  route: {
    params: {
      item?: CashGameGroupType
      gameType?: number
    }
  }
}

const ITEM_HEIGHT = 65

const getItemLayout = (_data: CashGameTableType[], index: number) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })

export const HomeCashGamesItemModal: React.FunctionComponent<CashGamesModalProps> = observer(props => {
  const { item, gameType = 1 } = props.route.params
  const { gameId, newGameEngine, listType } = item || {}

  const store = useStores()

  const arrFilters = CASH_TABLES_FILTERS

  const { filteredList, filterDetails: filters, isLoading } = store.HomeCashGamesTables

  const { flashGameList } = store.HomeCashGamesGroupsStore

  const flashItem = flashGameList?.find((flashItem) => {
    return flashItem.bigBlind === item.bigBlind && flashItem.gameId === item.gameId && flashItem.coinTypeId === item.coinTypeId
  })

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { filteredList, filterDetails, isLoading } = store.HomeCashGamesTables

  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const [isFetchingData, setFetchingData] = useState(true)

  const buttonsRef = useRef(CASH_TABLES_FILTERS.map(() => null)).current

  const gameTitle = gameId ? GameVariants[gameId].toUpperCase() : ''

  const navigateToTableNavigator = async (item?: CashGameTableType) => {

    store.setIsTableOpening(true)

    if (item?.isPrivate) {
      Alert.alert('Private Table', translate(`homeCashGame.thisIsPrivateTable`))
      store.setIsTableOpening(false)
      return
    }

    const openTableIds = []

    if (item) {
      trackCustomEventFirebase(TRACK_EVENTS.CASH_TABLE_SELECTED, store.AuthStore,
        {
          averageStack: item.averageStack,
          bigBlind: item.bigBlind,
          currentPlayersCount: item.currentPlayersCount,
          maxPlayersCount: item.maxPlayersCount,
          miniGameTypeId: item.gameType,
          runItTwice: item.runItTwice,
          straddle: item.straddle,
          isPrivate: item.isPrivate,
          isAnonymous: item.isAnonymous,
          gameType: item.gameId ? GameVariants[item.gameId] : GameVariants[item.gameType],
          screenName: store.NavigationState.currentRouteName || "",
          listType
        },
      )

      openTableIds.push({
        ...item,
        lobbyId: item.lobbyId || LOBBY_ID.RING_GAME,
        numberOfSeats: item.maxPlayersCount,
        isSitOutDummyTable: false,
        isDummy: false,
        startingPlayerChips: 0,
        gameTitle,
      })

      if (item.newGameEngine) await store.AuthStore.joinMainLobby()
    }

    navigation.navigate('PokerTableMain', { openTableIds, disableAnimation: false })
    if (store.NavigationState.currentRouteName !== 'Home') {
      navigation.dispatch(StackActions.popToTop())
    }
  }

  useEffect(() => {
    (async () => {
      if (store.isLobbyConnected && !item.newGameEngine) {
        await store.HomeCashGamesTables.getCashGameTableList(item.gameId, gameType, item.coinType, item.bigBlind)
        setFetchingData(false)
      }
    })()
  }, [store.isLobbyConnected])

  useEffect(() => {
    if (item.newGameEngine) {
      (async () => {
        CASH_TABLES_FILTERS.map((filter, index) => buttonsRef[index]?.toggleFilter(filterDetails[filter.key] ? 1 : 0))
        store.AuthStore.joinMainLobby()
        if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
          await store.HomeCashGamesTables.getTableList(item.configId, item.lobbyId)
        } else {
          await store.HomeCashGamesTables.getCashTableList(item.smallBlind, item.bigBlind, item.gameId, item.coinType)
        }
        setFetchingData(false)
      })()
    }
    return () => {
      store.HomeCashGamesTables.clearList()
    }
  }, [])

  const onItemPress = useRef(async (item: CashGameTableType) => {
    if (item.tableSize > 8) {
      Alert.alert(`Table with number of seats - ${item.tableSize} is not supported in mobile app`)
      return
    }
    const isOpenTable = openTablesRoomIds.includes(item.roomId)
    if (store.PokerTables.canJoinTables || isOpenTable) {
      if (Device.isFree) {
        trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_OPEN, store.AuthStore)
      }
      navigateToTableNavigator(item)
    } else {
      Alert.alert(
        translate(`commonMessages.maximumTableOpened`),
        translate(`commonMessages.3TablesAllowed`),
        [
          { text: translate(`commonMessages.gotoMyTables`), onPress: () => { navigateToTableNavigator() } },
          { text: translate(`commonMessages.continue`), onPress: () => null }
        ]
      )
    }
  }).current

  const onFilterButtonPress = useRef(async (key: string, index: number) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const currentValue = filterDetails[key]
    await buttonsRef[index]?.toggleFilter(currentValue ? 0 : 1)
    filterDetails.set(key, !currentValue)
  }).current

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

  const TitleComponent = useMemo(() => (
    <View style={styles.CenterComponent}>
      <CustomText style={styles.CenterComponentText}>{gameTitle}</CustomText>
    </View>
  ), [gameTitle])

  const ListEmptyComponent = useMemo(() => (
    <View style={styles.EmptyList}>
      <CustomText style={styles.TextCaption}>
        All tables for your selected stakes are occupied, but should be available soon. How about a few hands at other stakes?
      </CustomText>
    </View>
  ), [])

  const ListHeaderComponent = useMemo(() => {
    if (flashItem) {
      const onPress = () => {
        GameLobbyUtils.onCashItemPress(flashItem, navigation, store, GAME_LIST_TYPE.ZOOM_GAME, '')
      }

      return (
        <CashGameTableListFlashItem item={flashItem} onPress={onPress} />
      )
    }
    return (
      <View style={styles.FlatListContainer} />
    )
  }, [flashItem])

  const ListFooterComponent = useMemo(() => (
    <View style={styles.FooterContainer} />
  ), [])

  const TableListing = useMemo(() => {
    if (!isLoading && !isFetchingData) {
      return (
        <FlatList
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
          extraData={item}
          getItemLayout={getItemLayout}
          ListEmptyComponent={ListEmptyComponent}
          initialNumToRender={10}
        />
      )
    }
    return <ActivityIndicator size="large" animating={true} color={colors.inverseLoaderColor} />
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
            />
          )
        })}
      </View>
    ) : null
  }, [])

  const ModalHeader = useMemo(() => {
    const totalPlayersCount = Number(item?.playersCount || 0) + Number(item?.flashItemPlayersCount || 0)
    return (
      <View style={styles.ModalHeader}>
        <View style={styles.ModalHeaderContainer}>
          <View style={styles.ModalHeaderContent}>
            <View style={styles.ModalHeaderContentValues}>
              <CustomImage source={images['image_games_chip']} height={14} width={14} style={styles.ContentIconSvg}/>
              <CustomText style={styles.ContentValue}>
                {item && convertNumberToCommasKLC(item.smallBlind, true, false, false, false)}/{item && convertNumberToCommasKLC(item.bigBlind, true, false, false, false)}
              </CustomText>
            </View>
            <CustomText style={styles.ContentText}>Blinds</CustomText>
          </View>
          <View style={styles.ModalHeaderContent}>
            <View style={styles.ModalHeaderContentValues}>
              <PlayersIcon width={14} height={14} style={styles.ContentIconSvg} />
              <CustomText style={styles.ContentValue}>{totalPlayersCount}</CustomText>
            </View>
            <CustomText style={styles.ContentText}>Playing</CustomText>
          </View>
          <View style={styles.ModalHeaderContent}>
            <View style={styles.ModalHeaderContentValues}>
              <EntryIcon width={14} height={14} style={styles.ContentIconSvg} />
              <CustomText style={styles.ContentValue}>{item && convertNumberToCommasKLC(item.minBuyIn, true, false, true)}</CustomText>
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
      <ScreenHeader rightComponent={RightComponent} centerComponent={TitleComponent} containerStyle={styles.HeaderContainer} />
      {ModalHeader}
      <QuickJoin item={item} />
      {TableListing}
    </View>
  )
})
