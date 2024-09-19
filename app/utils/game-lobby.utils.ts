import { Alert, InteractionManager } from 'react-native'
import { CommonActions, StackActions } from '@react-navigation/native'
import { Device } from '@baazi-games/rn-utils-device'

import { COIN_TYPE, FREEROLL_PRACTICE_TABS, GAME_LIST_TYPE, GameVariants, LOBBY_ID, OFPGameVariants } from '@constants'
import { translate } from '@translate'
import { RootStore, StoreRef } from '@models'

import { PLOTLINE_EVENTS, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap, trackPlotlineEvent } from './track-events'
import { RequestTrace, TRACE_TYPE } from './request-trace'
import { RootNavigation } from './navigation'

interface PracticeTableConfigType {
  configId: number
  buyInAmount: number
  gameType: string
  bigBlind: number
  miniGameTypeId: number
  coinType: number
}

export const GameLobbyUtils = {

  navigateToTableNavigator: (openTableIds: any[] = [], showLoader: boolean = false, hideHandHistoryModal: boolean = false): void => {

    if (showLoader) {
      StoreRef.store.setIsTableOpening(true)
    }

    const navigateToTable = () => {
      if (StoreRef.store.NavigationState.currentRouteName !== 'Home') {
        RootNavigation.dispatch(StackActions.popToTop())
      }
      InteractionManager.runAfterInteractions(() => {
        RootNavigation.navigate('PokerTableMain', { openTableIds: openTableIds, disableAnimation: true, hideHandHistoryModal })
      })
    }

    if (showLoader) {
      setTimeout(navigateToTable, 50)
    } else {
      navigateToTable()
    }
  },

  showAlert: () => {
    Alert.alert(translate('commonMessages.maximumTableOpened'), translate('commonMessages.3TablesAllowed'), [
      {
        text: translate('commonMessages.gotoMyTables'),
        onPress: () => { GameLobbyUtils.navigateToTableNavigator() }
      },
      { text: translate('commonMessages.continue'), onPress: () => {} }
    ])
  },

  handleJoinGame: (item: ObjectType) => {
    if (!StoreRef.store.PokerTables.canJoinTables) {
      return GameLobbyUtils.showAlert()
    }

    if (StoreRef?.store?.AppStateStore?.shouldShowRGModal() && item.coinTypeId !== COIN_TYPE.PRACTICE) {
      const {smallBlind, bigBlind, gameId} = item
      StoreRef?.store?.AppStateStore?.showRGModal(false, undefined, smallBlind, bigBlind, gameId)
      return
    }
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME) {
      StoreRef.store.PokerTables.setZoomLobby(item.roomName, item.serverAddress)
    }
    StoreRef.store.BuyinModalStore.setBuyInModalData(item)
    trackPlotlineEvent(PLOTLINE_EVENTS.BUYIN_MODAL_SHOWN, {
      list_type: item.listType,
      game_type: GameVariants[item.gameId],
      big_blind: item.bigBlind,
      room_id: item.roomName
    })
  },

  onCashItemPress: (item: ObjectType, gameListType: GAME_LIST_TYPE, from = '') => {

    let eventName: string
    switch (gameListType) {
      case GAME_LIST_TYPE.CASH_GAME:
      case GAME_LIST_TYPE.RECENTLY_PLAYED:
        if (item.coinType === COIN_TYPE.CASH || item.coinTypeId === COIN_TYPE.CASH) {
          eventName = TRACK_EVENTS.CASH_STAKE_SELECTED
        } else {
          eventName = TRACK_EVENTS.CASH_LISTING_PRACTICE_STAKE_SELECTED
        }
        break
      case GAME_LIST_TYPE.All_IN_OR_FOLD:
        eventName = TRACK_EVENTS.AOF_STAKE_SELECTED
        break
      case GAME_LIST_TYPE.SUPER_HOLDEM:
        eventName = TRACK_EVENTS.SUPER_HOLDEM_STAKE_SELECTED
        break
      case GAME_LIST_TYPE.ZOOM_GAME:
        eventName = TRACK_EVENTS.FAST_STAKE_SELECTED
        break
      case GAME_LIST_TYPE.PRACTICE_GAME:
        eventName = TRACK_EVENTS.PRACTICE_STAKE_SELECTED
        break
      default:
        eventName = TRACK_EVENTS.CASH_STAKE_SELECTED
    }

    if (gameListType === GAME_LIST_TYPE.RECENTLY_PLAYED) {
      trackEventCleverTap(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, StoreRef.store.AuthStore, { ...item, from })
    }

    trackCustomEventFirebase(eventName, StoreRef.store.AuthStore, { ...item })
    if (item.newGameEngine) {
      if (item.tableSize > 8) {
        Alert.alert(`Table with number of seats - ${item.tableSize} is not supported in mobile app`)
        return
      }
      if (item.hasFlashStake || (item.lobbyId === LOBBY_ID.RING_GAME && !item.isAutoJoinEnabled)) {
        RootNavigation.navigate('HomeCashGamesItemModal', { item })
      } else if ([LOBBY_ID.ZOOM_GAME, LOBBY_ID.RING_GAME].includes(item.lobbyId)) {
        GameLobbyUtils.handleJoinGame(item)
      } else if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        StoreRef.store.BuyinModalStore.setAofModalData(item)
      }
    } else {
      RootNavigation.navigate('HomeCashGamesItemModal', { item })
    }
  },

  onCashGameItemPress: (item: ObjectType, gameTitle: string, listType?: GAME_LIST_TYPE | string) => {
    if (item.tableSize > 8) {
      Alert.alert(`Table with number of seats - ${item.tableSize} is not supported in mobile app`)
      return
    }
    const openTablesRoomIds = StoreRef.store.PokerTables.openTablesRoomIds
    const isOpenTable = openTablesRoomIds.includes(item.roomId)

    if (StoreRef.store.PokerTables.canJoinTables || isOpenTable) {
      if (Device.isFree) trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_OPEN, StoreRef.store.AuthStore)
      const openTableIds: any[] = []
      openTableIds.push({
        ...item,
        lobbyId: item.lobbyId || LOBBY_ID.RING_GAME,
        numberOfSeats: item.maxPlayersCount,
        isSitOutDummyTable: false,
        isDummy: false,
        startingPlayerChips: 0,
        gameTitle
      })

      if (item) {
        trackCustomEventFirebase(TRACK_EVENTS.CASH_TABLE_SELECTED, StoreRef.store.AuthStore, {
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
          screenName: StoreRef.store.NavigationState.currentRouteName || '',
          listType
        })
      }

      RequestTrace.startCustomTrace(TRACE_TYPE.TABLE_JOINING, item?.serverAddress)
      if (item?.isPrivate) {
        Alert.alert('Private Table', translate('homeCashGame.thisIsPrivateTable'))
        return
      }
      GameLobbyUtils.navigateToTableNavigator(openTableIds, true)
    } else {
      Alert.alert(
        translate('commonMessages.maximumTableOpened'),
        translate('commonMessages.3TablesAllowed'),
        [
          { text: translate('commonMessages.gotoMyTables'), onPress: () => { GameLobbyUtils.navigateToTableNavigator() } },
          { text: translate('commonMessages.continue'), onPress: () => null }
        ]
      )
    }
  },

  onOFCGroupItemPress: (ofcGameGroupItem: OFCGameGroupType) => {
    const eventName = ofcGameGroupItem.coinType === COIN_TYPE.PRACTICE ? TRACK_EVENTS.OFC_PRACTICE_GROUP_SELECTED : TRACK_EVENTS.OFC_GROUP_SELECTED
    trackCustomEventFirebase(eventName, StoreRef.store.AuthStore, { ...ofcGameGroupItem })
    RootNavigation.navigate('HomeOpenFaceItemModal', { ofcGameGroupItem })
  },

  onOFCItemPress: (item: ObjectType) => {
    if (!item) return

    const openTablesRoomIds = StoreRef.store.PokerTables.openTablesRoomIds
    const isOpenTable = openTablesRoomIds.includes(item.ofcId)

    if (StoreRef.store.PokerTables.canJoinTables || isOpenTable) {
      if (Device.isFree) trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_OPEN, StoreRef.store.AuthStore)

      const openTableIds: any[] = []
      openTableIds.push({
        id: item.id,
        roomId: item.ofcId,
        tourneyId: item.ofcId,
        serverId: item.serverId,
        gameType: item.gameType,
        lobbyId: item.lobbyId,
        gameId: item.gameId,
        serverUrl: item.serverURL,
        gameTitle: item.tournamentName,
        numberOfSeats: item.maxPlayers
      })
      if (item) {
        trackCustomEventFirebase(TRACK_EVENTS.OFC_TABLE_SELECTED, StoreRef.store.AuthStore,
          {
            buyIn: item.minBuyIn,
            pointValue: item.pointValue,
            currentPlayersCount: item.playersCount,
            maxPlayersCount: item.maxPlayers,
            fantasyGroupId: item.fantasyGroupId,
            gameType: OFPGameVariants[item.gameType] || OFPGameVariants[1],
            gameName: item.tournamentName,
            coinType: item.coinType,
            coinTypeId: item.coinType,
            screenName: StoreRef.store.NavigationState.currentRouteName || '',
            listType: GAME_LIST_TYPE.OPEN_FACE
          }
        )
      }
      if (item?.isPrivate) {
        Alert.alert('Private Table', translate('homeCashGame.thisIsPrivateTable'))
        return
      }
      GameLobbyUtils.navigateToTableNavigator(openTableIds, true)
    } else {
      Alert.alert(
        translate('commonMessages.maximumTableOpened'),
        translate('commonMessages.3TablesAllowed'),
        [
          { text: translate('commonMessages.gotoMyTables'), onPress: () => { GameLobbyUtils.navigateToTableNavigator() } },
          { text: translate('commonMessages.continue'), onPress: () => null }
        ]
      )
    }
  },

  onCashItemLongPress: (item: ObjectType) => {
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME || (item.lobbyId === LOBBY_ID.RING_GAME && item.newGameEngine && !item.isAutoJoinEnabled)) {
      GameLobbyUtils.handleJoinGame(item)
    } else {
      RootNavigation.navigate('HomeCashGamesItemModal', { item })
    }

  },

  fetchCashListing: async (gameListType: GAME_LIST_TYPE, isRefreshing = false) => {
    try {
      // !isRefreshing && store.HomeCashGamesGroupsStore.clearList()
      await StoreRef.store.HomeCashGamesGroupsStore.fetch(gameListType)
    } catch (err) {
      console.log('fetchCashListing', err, isRefreshing)
    }
  },

  fetchPrivateTableV2Listing: async () => {
    try {
      // !isRefreshing && store.HomeCashGamesGroupsStore.clearList()
      await StoreRef.store.HomePrivateGamesV2Store.fetch()
    } catch (err) {
      console.log('fetchCashListing', err)
    }
  },

  joinPrivateTable: async (inviteCode: string) => {
    try {
      StoreRef.store.setIsTableOpening(true)
      const data = await StoreRef.store.PokerTables.joinPrivateTable(inviteCode)
      StoreRef.store.setIsTableOpening(false)
      return data
    } catch (err) {
      console.log('fetchCashListing', err)
      StoreRef.store.setIsTableOpening(false)
    }
  },

  fetchOFCGroupListing: async (listType: GAME_LIST_TYPE = GAME_LIST_TYPE.OPEN_FACE) => {
    try {
      await StoreRef.store.HomeOpenFaceGroupsStore.fetch(listType)
    } catch (err) {
      console.log('fetchOFCGroupListing', err)
    }
  },

  fetchOFCTableListing: async (pointValue: number, fantasyGroupId: number, coinType: number) => {
    try {
      await StoreRef.store.HomeOpenFaceTables.fetch(pointValue, fantasyGroupId, coinType)
    } catch (err) {
      console.log('fetchOFCTableListing', err)
    }
  },

  onBackButtonPress: (goBackRoute: string, goBackRouteParams: ObjectType) => {
    if (goBackRoute) {
      RootNavigation.navigate(goBackRoute, goBackRouteParams)
      RootNavigation.setParams({ goBackRoute: null, goBackRouteParams: null } as never)
    } else {
      RootNavigation.dispatch((state) => (CommonActions.reset({ ...state, history: [] })))
      RootNavigation.navigate('LobbyNavigator')
    }
    return true
  },

  handleAutoJoinPracticeTable: async (store: RootStore, tableConfig: PracticeTableConfigType) => {
    const { configId, gameType, buyInAmount, miniGameTypeId, bigBlind, coinType } = tableConfig
    store.CashierStore.setPracticeGameAutoJoinLoader(true)
    await store.PokerTables.joinGameRequest(configId, buyInAmount, gameType, bigBlind, miniGameTypeId, coinType)
    store.CashierStore.setPracticeGameAutoJoinLoader(false)
  },

  handlePracticeGamesNavigation: () => {
    const SHOW_PRACTICE_CHIPS_CLAIM_DIALOG = false
    const { appSessionCount } = StoreRef.store.AppStateStore
    const { isPracticeChipsClaimed, practiceChips } = StoreRef.store.CashierStore
    const { practiceTableConfig } = StoreRef.store.AppStaticConfigStore?.cashGameConfig || {}
    const { autoJoinPracticeTableMinSessionCount, autoJoinPracticeTableMinBuyInAmount } = practiceTableConfig || {}
    if (Device.isFree || appSessionCount <= autoJoinPracticeTableMinSessionCount) {
      if (practiceChips < autoJoinPracticeTableMinBuyInAmount) {
        if (isPracticeChipsClaimed) {
          RootNavigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.practice.name })
        } else {
          StoreRef.store.CashierStore.claimPracticeChips(SHOW_PRACTICE_CHIPS_CLAIM_DIALOG)
          GameLobbyUtils.handleAutoJoinPracticeTable(StoreRef.store, practiceTableConfig)
        }
      } else if (practiceChips > autoJoinPracticeTableMinBuyInAmount) {
        GameLobbyUtils.handleAutoJoinPracticeTable(StoreRef.store, practiceTableConfig)
      }
    } else {
      RootNavigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.practice.name })
    }
  },

  showRGModal: ({ errorCode, animate = true }: { errorCode?: number; animate?: boolean }): void => {
    let isDark = true
    let smallBlind, bigBlind, gameId
    if (StoreRef.store?.BuyinModalStore.buyInModalData !== null) {
      smallBlind = StoreRef.store?.BuyinModalStore.buyInModalData.smallBlind
      bigBlind = StoreRef.store?.BuyinModalStore.buyInModalData.bigBlind
      gameId = StoreRef.store?.BuyinModalStore.buyInModalData.gameId
      isDark = false
    } else if (StoreRef.store?.BuyinModalStore.aofModalData) {
      const { smallBlind: SB, bigBlind: BB, miniGameTypeId } = StoreRef.store?.BuyinModalStore?.aofModalData ?? {}
      smallBlind = SB
      bigBlind = BB
      gameId = miniGameTypeId
      isDark = false
    } else if (StoreRef.store?.PokerTables?.activeTable?.c?.gameState) {
      const { gameSmallBlind, gameBigBlind } = StoreRef.store.PokerTables.activeTable.c.gameState
      smallBlind = gameSmallBlind
      bigBlind = gameBigBlind
      gameId = StoreRef.store.PokerTables.activeTable.c.gameState.gameId
    }
    StoreRef.store?.AppStateStore?.showRGModal(isDark, errorCode, smallBlind, bigBlind, gameId, animate)
    StoreRef.store?.BuyinModalStore.setBuyInModalData(null)
    StoreRef.store?.BuyinModalStore.setAofModalData(null)
  }
}
