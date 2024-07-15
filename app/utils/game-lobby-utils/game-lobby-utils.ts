import { COIN_TYPE, FREEROLL_PRACTICE_TABS, GAME_LIST_TYPE, GameVariants, LOBBY_ID, OFPGameVariants } from '@constants'
import { Alert } from 'react-native'
import { translate } from '@translate'
import { CommonActions, StackActions } from '@react-navigation/native'
import { PLOTLINE_EVENTS, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap, trackPlotlineEvent } from '../track-events'
import { RootStore, StoreRef } from '@models'
import { Device, RequestTrace, RootNavigation } from '@utils'

interface PracticeTableConfigType {
  configId: number,
  buyInAmount: number,
  gameType: string,
  bigBlind: number,
  miniGameTypeId: number,
  coinType: number,
}

export const GameLobbyUtils = {

  navigateToTableNavigator: async (openTableIds: any[], item?: ObjectType, clickEvent?: FunctionType) => {

    StoreRef.store.setIsTableOpening(true)

    if (item?.isPrivate) {
      Alert.alert('Private Table', translate(`homeCashGame.thisIsPrivateTable`))
      StoreRef.store.setIsTableOpening(false)
      return
    }

    if (item) {
      clickEvent?.()
      // if (item.newGameEngine) await store.AuthStore.joinMainLobby()
    }

    setTimeout(() => {
      RootNavigation.navigate('PokerTableMain', { openTableIds, disableAnimation: false })
      if (StoreRef.store.NavigationState.currentRouteName !== 'Home') {
        RootNavigation.dispatch(StackActions.popToTop())
      }
    }, 50)
  },

  showAlert: () => {
    Alert.alert(translate(`commonMessages.maximumTableOpened`), translate(`commonMessages.3TablesAllowed`), [
      {
        text: translate(`commonMessages.gotoMyTables`),
        onPress: () => {
          RootNavigation.navigate('PokerTableMain', { openTableIds: null, disableAnimation: true })
          if (StoreRef.store.NavigationState.currentRouteName !== 'Home') {
            RootNavigation.dispatch(StackActions.popToTop())
          }
        },
      },
      { text: translate(`commonMessages.continue`), onPress: () => {} },
    ])
  },

  handleJoinGame: (item: ObjectType) => {
    if (!StoreRef.store.PokerTables.canJoinTables) {
      return GameLobbyUtils.showAlert()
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
      trackCustomEventFirebase(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, StoreRef.store.AuthStore, {
        ...item,
        from
      })
      trackEventCleverTap(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, StoreRef.store.AuthStore, {
        ...item,
        from
      })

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

  onCashGameItemPress: (item: ObjectType, gameTitle: string, listType?: GAME_LIST_TYPE) => {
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
        gameTitle,
      })
      const clickEvent = () => {
        trackCustomEventFirebase(TRACK_EVENTS.CASH_TABLE_SELECTED, StoreRef.store.AuthStore,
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
            screenName: StoreRef.store.NavigationState.currentRouteName || "",
            listType
          },
        )
      }
      RequestTrace.startTableTrace(item.serverAddress)
      GameLobbyUtils.navigateToTableNavigator(openTableIds, item, clickEvent)
    } else {
      Alert.alert(
        translate(`commonMessages.maximumTableOpened`),
        translate(`commonMessages.3TablesAllowed`),
        [
          { text: translate(`commonMessages.gotoMyTables`), onPress: () => { GameLobbyUtils.navigateToTableNavigator( []) } },
          { text: translate(`commonMessages.continue`), onPress: () => null }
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

      const openTableIds : any[] = []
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
        numberOfSeats: item.maxPlayers,
      })
      const clickEvent = () => {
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
            screenName: StoreRef.store.NavigationState.currentRouteName || "",
            listType: GAME_LIST_TYPE.OPEN_FACE
          },
        )
      }
      GameLobbyUtils.navigateToTableNavigator(openTableIds, item, clickEvent)
    } else {
      Alert.alert(
        translate(`commonMessages.maximumTableOpened`),
        translate(`commonMessages.3TablesAllowed`),
        [
          { text: translate(`commonMessages.gotoMyTables`), onPress: () => { GameLobbyUtils.navigateToTableNavigator([]) } },
          { text: translate(`commonMessages.continue`), onPress: () => null }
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

  fetchCashListing: async (isRefreshing = false, gameListType: GAME_LIST_TYPE) => {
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
  }
}
