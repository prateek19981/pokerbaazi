import { useEffect, useRef } from 'react'
import { Alert } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { RootNavigation, trackEventCleverTap, TRACK_EVENTS, GameLobbyUtils } from '@utils'
import { translate } from '@translate'
import { GameVariants, GAME_LIST_TYPE, LOBBY_ID, MAX_OPEN_TABLES, SNACKBAR_STATUS, ToasterPriority, SnackbarDuration } from '@constants'
import { Logger } from '@services'
import { Environment } from '../../models/environment.ts'
import { LobbyType, useRegisteredTourneyGraphQL } from '../home-tourney/use-tourney-list'

const ERROR_TOASTER_OPTIONS: SnackbarOptions = {
  priority: ToasterPriority.HIGH,
  duration: SnackbarDuration.MEDIUM,
  translate: false
}

export const PokerSetTables = observer(() => {
  const store = useStores()
  const tourneyTables = useRef(null)

  const { fetchTourneys: fetchRegisteredTourneys } = useRegisteredTourneyGraphQL(LobbyType.TOURNAMENT_REGISTERED)
  const { fetchTourneys: fetchRegisteredFreerolls } = useRegisteredTourneyGraphQL(LobbyType.FREE_ROLL_REGISTERED)

  const openPokerTable = useRef(table => {
    Logger.log('openPokerTable', table)
    if (store.PokerTables.openTables?.length < MAX_OPEN_TABLES) {
      // open game table right away
      GameLobbyUtils.navigateToTableNavigator([table])
    } else {
      if (table.isZoom) {
        const alreadyOpenTable = store.PokerTables.openTables?.find(openTable => openTable.uniquePlayerId === table.uniquePlayerId)
        if (alreadyOpenTable) {
          GameLobbyUtils.navigateToTableNavigator([table])
        } else {
          Alert.alert(
            translate('zoomGame.startingZoom'),
            translate('zoomGame.couldNotStartZoom')
          )
        }
      } else if (table.isSng) {
        Alert.alert(
          translate('sitAndGo.sitAndGoStarting'),
          translate('sitAndGo.couldNotStartSitAndGo')
        )
      } else if (table.isTourney) {
        Alert.alert(
          translate('tableTourneyMessages.tournamentStarting'),
          translate('tableTourneyMessages.couldNotStartTourney')
        )
      } else {
        Alert.alert(
          translate('commonMessages.maximumTableOpened'),
          translate('commonMessages.3TablesAllowed')
        )
      }
    }
  }).current

  const handleAutoOpenTables = useRef((type, event, data) => {
    Logger.log(`Frontend - Event - ${type} - ${event} - ${JSON.stringify(data)}`)

    if (event === 'lobby-user-tourney-table-list' && data.userTourneyTable) {
      openPokerTable(data.userTourneyTable)
      tourneyTables.current = null
    } else if (event === 'current-playing-table') {
      GameLobbyUtils.navigateToTableNavigator(data)
    } else if (event === 'private-table-created') {
      store.HomePrivateGamesV2Store.addPrivateTable(data)
    } else if (event === 'go-to-table') {
      try {
        const { table } = data

        const alreadyOpenTable = table.lobbyId === LOBBY_ID.ZOOM_GAME
          ? store.PokerTables.openTables?.find(_table => _table.uniquePlayerId === table.uniquePlayerId)
          : store.PokerTables.openTables?.find(_table => _table.roomId === table.roomId)
        Logger.log(`prevTable - ${JSON.stringify(alreadyOpenTable)}`)

        if (alreadyOpenTable) {
          if (store.PokerTables.isJoinSimilarInProgress && table.lobbyId === LOBBY_ID.RING_GAME) {
            store.PokerTables.setJoinSimilarInProgress(false)
          } else if (table.lobbyId === LOBBY_ID.ZOOM_GAME) {
            alreadyOpenTable.changeToNewTable(table)
          } else if ([LOBBY_ID.PRIVATE_TABLE, LOBBY_ID.TOURNAMENT].includes(table.lobbyId)) {
            openPokerTable(table)
          }
        } else {
          const listType = table.coinTypeId === 2 ? GAME_LIST_TYPE.PRACTICE_GAME : table.lobbyId === 12 ? GAME_LIST_TYPE.All_IN_OR_FOLD : GAME_LIST_TYPE.CASH_GAME
          !table.isAutoOpen && trackEventCleverTap(TRACK_EVENTS.BUYIN, store.AuthStore, {
            gameType: GameVariants[table.gameId],
            listType,
            screenName: store.NavigationState.currentRouteName || '',
            bigBlind: table.bigBlind,
            buyinAmount: table.buyInAmount,
            roomId: table.roomId
          })
          openPokerTable(table)
        }
      } catch (e) {
        Logger.error(`Error when navigating to zoom table : ${JSON.stringify(e)}`, e)
      }
    }
    else if (event === 'go-to-dummy-table') {
      if (data?.table) {
        // If table with uniquePlayerId already exist don't open new dummy table
        // wait for join table event to replace existing table
        const alreadyOpenTable = store.PokerTables.openTables?.find(table => table.uniquePlayerId && (table.uniquePlayerId === data.table.uniquePlayerId))
        const dummyBuyInTable = store.PokerTables.openTables?.find(table => table.uniquePlayerId && (table.uniquePlayerId === data.prevUniquePlayerId))
        if (alreadyOpenTable) {
          if (data.table.isSitOutDummyTable) {
            alreadyOpenTable.sitOutState(data.table)
          }
        } else if (dummyBuyInTable) {
          dummyBuyInTable.replaceDummyBuyInTable(data.table)
        } else {
          const listType = data.table.lobbyId === 11 ? GAME_LIST_TYPE.ZOOM_GAME : data.table.coinTypeId === 2 ? GAME_LIST_TYPE.PRACTICE_GAME : data.table.lobbyId === 12 ? GAME_LIST_TYPE.All_IN_OR_FOLD : GAME_LIST_TYPE.CASH_GAME
          !data.table.isAutoOpen && trackEventCleverTap(TRACK_EVENTS.BUYIN, store.AuthStore, {
            gameType: GameVariants[data.table.gameId],
            listType,
            screenName: store.NavigationState.currentRouteName || '',
            bigBlind: data.table.bigBlind,
            buyinAmount: data.table.startingPlayerChips,
            roomId: data.table.roomId
          })
          openPokerTable(data.table)
        }
      } else if (!data.isJoinSimilar) {
        if (store.PokerTables.isJoinSimilarInProgress) {
          store.PokerTables.setJoinSimilarInProgress(false)
        }
        if (store.AppStateStore.isRgErrorCode(data.errorCode)) {
          GameLobbyUtils.showRGModal({ errorCode: data.errorCode, animate: false })
        }
        if (store.AppStateStore.isStateBannedCode(data.errorCode)) {
          GameLobbyUtils.showStateBannedError(data.message)
        }
        else {
          store.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: data?.message || 'Sorry! could not process your Buy-In request'
          }, ERROR_TOASTER_OPTIONS)
        }

        store.PokerTables.setJoinSimilarInProgress(false)
      }
    } else if (event === 'zoom-lobby-quit-game') {
      const openedTable = store.PokerTables.openTables?.find(table => table.uniquePlayerId === data.uniquePlayerId)
      if (openedTable) {
        openedTable.handleZoomLobbyQuit(data)
      }
    } else if (event === 'table-close-home-navigation') {
      store.AppStateStore.setShowAllGamesModal(false)
    }
    /** Exiting the tutorial if user has already joined rooms for old game server  */
    else if (event === 'table-close-tutorial') {
      const tableToExit = store.PokerTables.activeTable
      if (tableToExit && tableToExit.lobbyId === LOBBY_ID.TUTORIAL) {
        tableToExit.c.fireAnimationEvent('table-close-tutorial', { })
        Alert.alert(translate('tutorial.alreadyJoined'), translate('tutorial.alreadyActiveTable'), [
          {
            text: translate('commonMessages.continue'),
            onPress: () => {
              RootNavigation.navigate('PokerTableMain', { openTableIds: null, disableAnimation: true })
            }
          }
        ])
      }
    }
  }).current

  useEffect(() => {
    Object.keys(store.ngeTourCommLobbyConnectors).forEach(address => {
      if (store.ngeTourCommLobbyConnectors[address]?.listeners('ngeLobbyConnector').length === 0) {
        store.ngeTourCommLobbyConnectors[address].on('ngeLobbyConnector', handleAutoOpenTables)
      }
    })
  }, [store.ngeTourCommLobbyConnectors])

  useEffect(() => {
    if (Object.keys(store.ngeLobbyConnector).length > 0) {
      Object.keys(store.ngeLobbyConnector).forEach((address) => {
        if (store.isNgeLobbyConnected[address] || store.isNgeLobbyConnected[address] === undefined) {
          if (store.ngeLobbyConnector[address].listeners('ngeLobbyConnector').length === 0) {
            store.ngeLobbyConnector[address].on('ngeLobbyConnector', handleAutoOpenTables)
          }
        } else {
          store.ngeLobbyConnector[address]?.removeListener('ngeLobbyConnector', handleAutoOpenTables)
        }
      })
    }
  }, [store.ngeLobbyCount])

  useEffect(() => {
    if (store.isNgeMainLobbyConnected) {
      Environment.ngeMainLobbyConnector?.on('ngeLobbyConnector', handleAutoOpenTables)
    }
    return () => {
      Environment.ngeMainLobbyConnector?.removeListener('ngeLobbyConnector', handleAutoOpenTables)
    }
  }, [store.isNgeMainLobbyConnected])

  useEffect(() => {
    if (store.lobbyConnector && store.isLobbyConnected) {
      // Upon receiving this event, we should display a prompt asking
      // user whether he wants to join tournament, which is starting.
      store.lobbyConnector.on('connector', handleAutoOpenTables)
      // Automatically open game tables, where user is currently playing.
      store.lobbyConnector.isConnected && store.PokerTables.fetchAutoOpenTables()
    } else {
      store.lobbyConnector && store.lobbyConnector.removeListener('connector', handleAutoOpenTables)
    }
  }, [store.isLobbyConnected])

  useEffect(() => {
    if (store.lobbyConnectorOFC && store.isLobbyOfcConnected) {
      store.lobbyConnectorOFC.on('connector', handleAutoOpenTables)
      store.lobbyConnectorOFC.isConnected && store.PokerTables.fetchAutoOpenOFCTables()
    } else {
      store.lobbyConnectorOFC && store.lobbyConnectorOFC.removeListener('connector', handleAutoOpenTables)
    }
  }, [store.isLobbyOfcConnected])

  useEffect(() => {
    store.PokerTables.getUserJoinedRooms()
    return () => {
      if (Object.keys(store.ngeLobbyConnector).length > 0) {
        Object.keys(store.ngeLobbyConnector).forEach((address) => {
          store.ngeLobbyConnector[address]?.removeListener('ngeLobbyConnector', handleAutoOpenTables)
        })
      }
    }
  }, [store.isLobbyOfcConnected])

  useEffect(() => {
    if ((store.AppStateStore.tourneyGraphQLEnabled || store.AppStateStore.freerollGraphQLEnabled) && store.AuthStore.userNickname && !store.isAppMinimized) {
      fetchRegisteredTourneys()
      fetchRegisteredFreerolls()
    }
  }, [store.AppStateStore.tourneyGraphQLEnabled && store.AppStateStore.freerollGraphQLEnabled, store.AuthStore.userNickname, store.isAppMinimized])

  return null
})
