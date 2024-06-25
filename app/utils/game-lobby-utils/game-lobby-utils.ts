import { COIN_TYPE, FREEROLL_PRACTICE_TABS, GAME_LIST_TYPE, GameVariants, LOBBY_ID, OFPGameVariants } from '@constants'
import { Alert } from 'react-native'
import { translate } from '@translate'
import { CommonActions, StackActions } from '@react-navigation/native'
import { PLOTLINE_EVENTS, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap, trackPlotlineEvent } from '../track-events'
import { RootStore, StoreRef } from '@models'
import { Device, RequestTrace } from '@utils'

interface PracticeTableConfigType {
  configId: number,
  buyInAmount: number,
  gameType: string,
  bigBlind: number,
  miniGameTypeId: number,
  coinType: number,
}

export const GameLobbyUtils = {

  navigateToTableNavigator: async (store, navigation, openTableIds: any[], item?: CashGameTableType, clickEvent?: FunctionType) => {

    store.setIsTableOpening(true)

    if (item?.isPrivate) {
      Alert.alert('Private Table', translate(`homeCashGame.thisIsPrivateTable`))
      store.setIsTableOpening(false)
      return
    }

    if (item) {
      clickEvent && clickEvent()
      // if (item.newGameEngine) await store.AuthStore.joinMainLobby()
    }

    setTimeout(() => {
      navigation.navigate('PokerTableMain', { openTableIds, disableAnimation: false })
      if (store.NavigationState.currentRouteName !== 'Home') {
        navigation.dispatch(StackActions.popToTop())
      }
    }, 50)
  },

  showAlert: (navigation, store) => {
    Alert.alert(translate(`commonMessages.maximumTableOpened`), translate(`commonMessages.3TablesAllowed`), [
      {
        text: translate(`commonMessages.gotoMyTables`),
        onPress: () => {
          navigation.navigate('PokerTableMain', {
            openTableIds: null,
            disableAnimation: true,
          })
          if (store.NavigationState.currentRouteName !== 'Home') {
            navigation.dispatch(StackActions.popToTop())
          }
        },
      },
      { text: translate(`commonMessages.continue`), onPress: () => {} },
    ])
  },

  handleJoinGame: (item, store, navigation) => {
    if (!store.PokerTables.canJoinTables) {
      return GameLobbyUtils.showAlert(navigation, store)
    }
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME) {
      store.PokerTables.setZoomLobby(item.roomName, item.serverAddress)
    }
    store.BuyinModalStore.setBuyInModalData(item)
    trackPlotlineEvent(PLOTLINE_EVENTS.BUYIN_MODAL_SHOWN, {
      list_type: item.listType,
      game_type: GameVariants[item.gameId],
      big_blind: item.bigBlind,
      room_id: item.roomName
    })
  },

  onCashItemPress: (item, navigation, store, gameListType, from = '') => {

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
      trackCustomEventFirebase(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, store.AuthStore, {
        ...item,
        from
      })
      trackEventCleverTap(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, store.AuthStore, {
        ...item,
        from
      })

    }

    trackCustomEventFirebase(eventName, store.AuthStore, { ...item })
    if (item.newGameEngine) {
      if (item.tableSize > 8) {
        Alert.alert(`Table with number of seats - ${item.tableSize} is not supported in mobile app`)
        return
      }
      if (item.hasFlashStake || (item.lobbyId === LOBBY_ID.RING_GAME && !item.isAutoJoinEnabled)) {
        navigation.navigate('HomeCashGamesItemModal', { item })
      } else if ([LOBBY_ID.ZOOM_GAME, LOBBY_ID.RING_GAME].includes(item.lobbyId)) {
        GameLobbyUtils.handleJoinGame(item, store, navigation)
      } else if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        store.BuyinModalStore.setAofModalData(item)
      }
    } else {
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  },

  onCashGameItemPress: (item, navigation, store, gameTitle, listType) => {
    if (item.tableSize > 8) {
      Alert.alert(`Table with number of seats - ${item.tableSize} is not supported in mobile app`)
      return
    }
    const openTablesRoomIds = store.PokerTables.openTablesRoomIds
    const isOpenTable = openTablesRoomIds.includes(item.roomId)

    if (store.PokerTables.canJoinTables || isOpenTable) {
      if (Device.isFree) trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_OPEN, store.AuthStore)
      const openTableIds = []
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
      }
      RequestTrace.startTableTrace(item.serverAddress)
      GameLobbyUtils.navigateToTableNavigator(store, navigation, openTableIds, item, clickEvent)
    } else {
      Alert.alert(
        translate(`commonMessages.maximumTableOpened`),
        translate(`commonMessages.3TablesAllowed`),
        [
          { text: translate(`commonMessages.gotoMyTables`), onPress: () => { GameLobbyUtils.navigateToTableNavigator(store, navigation, []) } },
          { text: translate(`commonMessages.continue`), onPress: () => null }
        ]
      )
    }
  },

  onOFCGroupItemPress: (ofcGameGroupItem: OFCGameGroupType, navigation) => {
    const eventName = ofcGameGroupItem.coinType === COIN_TYPE.PRACTICE ? TRACK_EVENTS.OFC_PRACTICE_GROUP_SELECTED : TRACK_EVENTS.OFC_GROUP_SELECTED
    trackCustomEventFirebase(eventName, StoreRef.store.AuthStore, { ...ofcGameGroupItem })
    navigation.navigate('HomeOpenFaceItemModal', { ofcGameGroupItem })
  },

  onOFCItemPress: (item, navigation) => {
    if (!item) return

    const openTablesRoomIds = StoreRef.store.PokerTables.openTablesRoomIds
    const isOpenTable = openTablesRoomIds.includes(item.ofcId)

    if (StoreRef.store.PokerTables.canJoinTables || isOpenTable) {
      if (Device.isFree) trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_OPEN, StoreRef.store.AuthStore)

      const openTableIds = []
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
      GameLobbyUtils.navigateToTableNavigator(StoreRef.store, navigation, openTableIds, item, clickEvent)
    } else {
      Alert.alert(
        translate(`commonMessages.maximumTableOpened`),
        translate(`commonMessages.3TablesAllowed`),
        [
          { text: translate(`commonMessages.gotoMyTables`), onPress: () => { GameLobbyUtils.navigateToTableNavigator(StoreRef.store, navigation, []) } },
          { text: translate(`commonMessages.continue`), onPress: () => null }
        ]
      )
    }
  },

  onCashItemLongPress: (item, navigation, store, gameListType, from = '') => {
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME || (item.lobbyId === LOBBY_ID.RING_GAME && item.newGameEngine && !item.isAutoJoinEnabled)) {
      GameLobbyUtils.handleJoinGame(item, store, navigation)
    } else {
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  },

  fetchCashListing: async (isRefreshing = false, store, gameListType) => {
    try {
      // !isRefreshing && store.HomeCashGamesGroupsStore.clearList()
      await store.HomeCashGamesGroupsStore.fetch(gameListType)
    } catch (err) {
      console.log('fetchCashListing', err)
    }
  },

  fetchPrivateTableV2Listing: async (isRefreshing = false, store) => {
    try {
      // !isRefreshing && store.HomeCashGamesGroupsStore.clearList()
      await store.HomePrivateGamesV2Store.fetch()
    } catch (err) {
      console.log('fetchCashListing', err)
    }
  },

  joinPrivateTable: async (store, inviteCode) => {
    try {
      store.setIsTableOpening(true)
      const data = await store.PokerTables.joinPrivateTable(inviteCode)
      store.setIsTableOpening(false)
      return data
    } catch (err) {
      console.log('fetchCashListing', err)
      store.setIsTableOpening(false)
    }
  },

  fetchOFCGroupListing: async (listType: GAME_LIST_TYPE = GAME_LIST_TYPE.OPEN_FACE) => {
    try {
      await StoreRef.store.HomeOpenFaceGroupsStore.fetch(listType)
    } catch (err) {
      console.log('fetchOFCGroupListing', err)
    }
  },

  fetchOFCTableListing: async (pointValue, fantasyGroupId, coinType: number) => {
    try {
      await StoreRef.store.HomeOpenFaceTables.fetch(pointValue, fantasyGroupId, coinType)
    } catch (err) {
      console.log('fetchOFCTableListing', err)
    }
  },

  onBackButtonPress: (goBackRoute, goBackRouteParams, navigation) => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.setParams({ goBackRoute: null, goBackRouteParams: null } as never)
    } else {
      navigation.dispatch((state) => (CommonActions.reset({ ...state, history: [] })))
      navigation.navigate('LobbyNavigator')
    }
    return true
  },

  handleAutoJoinPracticeTable: async (store: RootStore, tableConfig: PracticeTableConfigType) => {
    const { configId, gameType, buyInAmount, miniGameTypeId, bigBlind, coinType } = tableConfig
    store.CashierStore.setPracticeGameAutoJoinLoader(true)
    await store.PokerTables.joinGameRequest(configId, buyInAmount, gameType, bigBlind, miniGameTypeId, coinType)
    store.CashierStore.setPracticeGameAutoJoinLoader(false)
  },

  handlePracticeGamesNavigation: (store: RootStore, navigation: NavigationType) => {
    const SHOW_PRACTICE_CHIPS_CLAIM_DIALOG = false
    const { appSessionCount } = store.AppStateStore
    const { isPracticeChipsClaimed, practiceChips } = store.CashierStore
    const { practiceTableConfig } = store.AppStaticConfigStore?.cashGameConfig || {}
    const { autoJoinPracticeTableMinSessionCount, autoJoinPracticeTableMinBuyInAmount } = practiceTableConfig || {}
    if (Device.isFree || appSessionCount <= autoJoinPracticeTableMinSessionCount) {
      if (practiceChips < autoJoinPracticeTableMinBuyInAmount) {
        if (isPracticeChipsClaimed) {
          navigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.practice.name })
        } else {
          store.CashierStore.claimPracticeChips(SHOW_PRACTICE_CHIPS_CLAIM_DIALOG)
          GameLobbyUtils.handleAutoJoinPracticeTable(store, practiceTableConfig)
        }
      } else if (practiceChips > autoJoinPracticeTableMinBuyInAmount) {
        GameLobbyUtils.handleAutoJoinPracticeTable(store, practiceTableConfig)
      }
    } else {
      navigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.practice.name })
    }
  }
}
