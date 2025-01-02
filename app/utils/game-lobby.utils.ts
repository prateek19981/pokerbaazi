import { Logger } from '@baazi-games/rn-services-logger'
import { Device } from '@baazi-games/rn-utils-device'

import {
  COIN_TYPE,
  FREEROLL_PRACTICE_TABS,
  GAME_LIST_TYPE,
  GAME_TYPE,
  GameVariants,
  LOBBY_ID,
  OFPGameVariants,
  SNACKBAR_STATUS,
  ToasterPriority
} from '@constants'
import { StoreRef } from '@models'
import { CommonActions, StackActions } from '@react-navigation/native'
import { translate } from '@translate'
import { Alert, InteractionManager } from 'react-native'
import { RootNavigation } from './navigation'
import { RequestTrace, TRACE_TYPE } from './request-trace'

import { PLOTLINE_EVENTS, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap, trackPlotlineEvent } from './track-events'

export const GameLobbyUtils = {

  navigateToTableNavigator: (openTableIds: OpenTableType[] = [], showLoader: boolean = false, hideHandHistoryModal: boolean = false): void => {

    if (showLoader) {
      StoreRef.store?.setIsTableOpening(true)
    }

    const navigateToTable = (): void => {
      if (StoreRef.store?.NavigationState.currentRouteName !== 'Home') {
        RootNavigation.dispatch(StackActions.popToTop())
      }
      setTimeout(() => {
        InteractionManager.runAfterInteractions(() => {
          RootNavigation.navigate('PokerTableMain', { openTableIds: openTableIds, disableAnimation: true, hideHandHistoryModal })
        })
      }, 50)
    }

    if (showLoader) {
      setTimeout(navigateToTable, 50)
    } else {
      navigateToTable()
    }
  },

  showAlert: (): void => {
    Alert.alert(translate('commonMessages.maximumTableOpened'), translate('commonMessages.3TablesAllowed'), [
      {
        text: translate('commonMessages.gotoMyTables'),
        onPress: (): void => GameLobbyUtils.navigateToTableNavigator()
      },
      { text: translate('commonMessages.continue'), onPress: (): null => null }
    ])
  },

  showMaxTableLimitExceedAlert: () => {
    Alert.alert(translate('commonMessages.maximumTableOpened'), translate('commonMessages.3TablesAllowed'), [
      {
        text: translate('commonMessages.gotoMyTables'),
        onPress: () => { GameLobbyUtils.navigateToTableNavigator() }
      }
    ])
  },

  handleJoinGame: (item: CashGameGroupType): void => {
    if (!StoreRef.store?.PokerTables.canJoinTables) {
      return GameLobbyUtils.showAlert()
    }

    if (StoreRef?.store?.AppStateStore?.shouldShowRGModal() && item.coinTypeId !== COIN_TYPE.PRACTICE) {
      const { smallBlind, bigBlind, gameId } = item
      StoreRef?.store?.AppStateStore?.showRGModal(false, undefined, String(smallBlind), String(bigBlind), String(gameId))
      return
    }
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME) {
      StoreRef.store?.PokerTables.setZoomLobby(item.roomName, item.serverAddress)
    }
    StoreRef.store?.BuyinModalStore.setBuyInModalData(item)
    trackPlotlineEvent(PLOTLINE_EVENTS.BUYIN_MODAL_SHOWN, {
      list_type: item.listType,
      game_type: GameVariants[item.gameId],
      big_blind: item.bigBlind,
      room_id: item.roomName
    })
  },

  onCashItemPress: (item: CashGameGroupType, gameListType: GAME_LIST_TYPE, from = ''): void => {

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
      case GAME_LIST_TYPE.BOMB_POT:
        eventName = TRACK_EVENTS.BOMB_POT_STAKE_SELECTED
        break
      default:
        eventName = TRACK_EVENTS.CASH_STAKE_SELECTED
    }

    if (gameListType === GAME_LIST_TYPE.RECENTLY_PLAYED) {
      trackEventCleverTap(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, StoreRef.store?.AuthStore, { ...item, from })
    }

    trackCustomEventFirebase(eventName, StoreRef.store?.AuthStore, { ...item })
    if (item.newGameEngine) {
      if (item.tableSize > 8) {
        Alert.alert(`Table with number of seats - ${item.tableSize} is not supported in mobile app`)
        return
      }
      const isAutoJoinEnabled = StoreRef.store?.AppStaticConfigStore.cashGameConfig?.ngeListingConfig?.isAutoJoinEnabled
      if (!isAutoJoinEnabled) {
        item.onlyBombPot = gameListType === GAME_LIST_TYPE.BOMB_POT
        RootNavigation.navigate('HomeCashGamesItemModal', { item })
      } else if (item.hasFlashStake || (item.lobbyId === LOBBY_ID.RING_GAME && !item.isAutoJoinEnabled)) {
        item.onlyBombPot = gameListType === GAME_LIST_TYPE.BOMB_POT
        RootNavigation.navigate('HomeCashGamesItemModal', { item })
      } else if ([LOBBY_ID.ZOOM_GAME, LOBBY_ID.RING_GAME].includes(item.lobbyId)) {
        GameLobbyUtils.handleJoinGame(item)
      } else if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        StoreRef.store?.BuyinModalStore.setAofModalData(item)
      }
    } else {
      RootNavigation.navigate('HomeCashGamesItemModal', { item })
    }
  },

  onCashGameItemPress: (item: CashGameTableType, gameTitle: string, listType?: GAME_LIST_TYPE | string): void => {
    if (item.tableSize > 8) {
      Alert.alert(`Table with number of seats - ${item.tableSize} is not supported in mobile app`)
      return
    }
    const openTablesRoomIds = StoreRef.store?.PokerTables.openTablesRoomIds
    const isOpenTable = openTablesRoomIds.includes(item.roomId)

    if (StoreRef.store?.PokerTables.canJoinTables || isOpenTable) {
      if (Device.isFree) trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_OPEN, StoreRef.store?.AuthStore)
      const openTableIds: OpenTableType[] = []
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
        trackCustomEventFirebase(TRACK_EVENTS.CASH_TABLE_SELECTED, StoreRef.store?.AuthStore, {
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
          screenName: StoreRef.store?.NavigationState.currentRouteName || '',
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
      Alert.alert(translate('commonMessages.maximumTableOpened'), translate('commonMessages.3TablesAllowed'), [
        {
          text: translate('commonMessages.gotoMyTables'),
          onPress: (): void => {
            GameLobbyUtils.navigateToTableNavigator()
          }
        },
        { text: translate('commonMessages.continue'), onPress: (): null => null }
      ])
    }
  },

  onOFCGroupItemPress: (ofcGameGroupItem: OFCGameGroupType): void => {
    const eventName = ofcGameGroupItem.coinType === COIN_TYPE.PRACTICE ? TRACK_EVENTS.OFC_PRACTICE_GROUP_SELECTED : TRACK_EVENTS.OFC_GROUP_SELECTED
    trackCustomEventFirebase(eventName, StoreRef.store?.AuthStore, { ...ofcGameGroupItem })
    RootNavigation.navigate('HomeOpenFaceItemModal', { ofcGameGroupItem })
  },

  onOFCItemPress: (item: OpenFaceItemType): void => {
    if (!item) return

    const openTablesRoomIds = StoreRef.store?.PokerTables.openTablesRoomIds
    const isOpenTable = openTablesRoomIds.includes(item.ofcId)

    if (StoreRef.store?.PokerTables.canJoinTables || isOpenTable) {
      if (Device.isFree) trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_OPEN, StoreRef.store?.AuthStore)

      const openTableIds: OpenTableType[] = []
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
        trackCustomEventFirebase(TRACK_EVENTS.OFC_TABLE_SELECTED, StoreRef.store?.AuthStore, {
          buyIn: item.minBuyIn,
          pointValue: item.pointValue,
          currentPlayersCount: item.playersCount,
          maxPlayersCount: item.maxPlayers,
          fantasyGroupId: item.fantasyGroupId,
          gameType: OFPGameVariants[item.gameType] || OFPGameVariants[1],
          gameName: item.tournamentName,
          coinType: item.coinType,
          coinTypeId: item.coinType,
          screenName: StoreRef.store?.NavigationState.currentRouteName || '',
          listType: GAME_LIST_TYPE.OPEN_FACE
        })
      }
      if (item?.isPrivate) {
        Alert.alert('Private Table', translate('homeCashGame.thisIsPrivateTable'))
        return
      }
      GameLobbyUtils.navigateToTableNavigator(openTableIds, true)
    } else {
      Alert.alert(translate('commonMessages.maximumTableOpened'), translate('commonMessages.3TablesAllowed'), [
        {
          text: translate('commonMessages.gotoMyTables'),
          onPress: (): void => {
            GameLobbyUtils.navigateToTableNavigator()
          }
        },
        { text: translate('commonMessages.continue'), onPress: (): null => null }
      ])
    }
  },

  onCashItemLongPress: (item: CashGameGroupType): void => {
    const isAutoJoinEnabled = StoreRef.store?.AppStaticConfigStore.cashGameConfig?.ngeListingConfig?.isAutoJoinEnabled
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME || (item.lobbyId === LOBBY_ID.RING_GAME && item.newGameEngine && !item.isAutoJoinEnabled && isAutoJoinEnabled)) {
      GameLobbyUtils.handleJoinGame(item)
    } else {
      RootNavigation.navigate('HomeCashGamesItemModal', { item })
    }

  },

  fetchCashListing: async (gameListType: GAME_LIST_TYPE, isRefreshing?: boolean): Promise<void> => {
    try {
      if (gameListType === GAME_LIST_TYPE.BOMB_POT) {
        await StoreRef.store?.HomeCashGamesGroupsStore.fetchNGEBombPotList(gameListType)
      } else {
        await StoreRef.store?.HomeCashGamesGroupsStore.fetch(gameListType)
      }
    } catch (error) {
      Logger.log(`GameLobbyUtils::fetchCashListing - error: ${error}, isRefreshing: ${isRefreshing}`)
    }
  },

  fetchPrivateTableV2Listing: async (): Promise<void> => {
    try {
      await StoreRef.store?.HomePrivateGamesV2Store.fetch()
    } catch (error) {
      Logger.error('GameLobbyUtils::fetchPrivateTableV2Listing - error:', error)
    }
  },

  joinPrivateTable: async (inviteCode: string): Promise<OpenTableType | void> => {
    try {
      StoreRef.store?.setIsTableOpening(true)
      const data = await StoreRef.store?.PokerTables.joinPrivateTable(inviteCode)
      StoreRef.store?.setIsTableOpening(false)
      return data
    } catch (error) {
      Logger.error('GameLobbyUtils::joinPrivateTable - error: ', error)
      StoreRef.store?.setIsTableOpening(false)
    }
  },

  fetchOFCGroupListing: async (listType: GAME_LIST_TYPE = GAME_LIST_TYPE.OPEN_FACE): Promise<void> => {
    try {
      await StoreRef.store?.HomeOpenFaceGroupsStore.fetch(listType)
    } catch (error) {
      Logger.error('GameLobbyUtils::fetchOFCGroupListing - error: ', error)
    }
  },

  fetchOFCTableListing: async (pointValue: number, fantasyGroupId: number, coinType: number): Promise<void> => {
    try {
      await StoreRef.store?.HomeOpenFaceTables.fetch(pointValue, fantasyGroupId, coinType)
    } catch (error) {
      Logger.error('GameLobbyUtils::fetchOFCTableListing - error: ', error)
    }
  },

  onBackButtonPress: (goBackRoute?: string, goBackRouteParams?: ObjectType): boolean => {
    if (goBackRoute) {
      RootNavigation.navigate(goBackRoute, goBackRouteParams)
      RootNavigation.setParams({ goBackRoute: null, goBackRouteParams: null } as never)
    } else {
      RootNavigation.dispatch((state) => CommonActions.reset({ ...state, history: [] }))
      RootNavigation.navigate('LobbyNavigator')
    }
    return true
  },

  handleAutoJoinPracticeTable: async (): Promise<void> => {
    if (StoreRef.store) {
      const { practiceTableConfig } = StoreRef.store.AppStaticConfigStore?.cashGameConfig || {}
      const { configId, gameType, buyInAmount, miniGameTypeId, bigBlind, coinType } = practiceTableConfig
      StoreRef.store.CashierStore.setPracticeGameAutoJoinLoader(true)
      await StoreRef.store.PokerTables.joinGameRequest(configId, buyInAmount, gameType as GAME_TYPE, bigBlind, miniGameTypeId, coinType)
      StoreRef.store.CashierStore.setPracticeGameAutoJoinLoader(false)
    }
  },

  handlePracticeGamesNavigation: (): void => {
    const isAutoJoinEnabled = StoreRef.store?.AppStaticConfigStore.cashGameConfig?.ngeListingConfig?.isAutoJoinEnabled

    if (isAutoJoinEnabled && StoreRef.store) {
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
            GameLobbyUtils.handleAutoJoinPracticeTable()
          }
        } else if (practiceChips > autoJoinPracticeTableMinBuyInAmount) {
          GameLobbyUtils.handleAutoJoinPracticeTable()
        }
      } else {
        RootNavigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.practice.name })
      }
    } else {
      RootNavigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.practice.name })
    }
  },

  showRGModal: ({ errorCode, animate = true }: { errorCode?: number; animate?: boolean }): void => {
    if (StoreRef.store) {
      let isDark = true
      let smallBlind: string = '', bigBlind: string = '', gameId: string = ''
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
  },

  showStateBannedError: (message?: string): void => {
    const error = message ?? 'Buy-in is currently blocked due to regulatory restrictions'
    StoreRef.store?.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error }, { translate: false, priority: ToasterPriority.HIGH })
  }
}
