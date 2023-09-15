import React, { useEffect, useRef } from 'react'
import { Alert } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { AudioPlayer, RootNavigation, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { translate } from '@translate'
import { GameVariants, GAME_LIST_TYPE, LOBBY_ID, MAX_OPEN_TABLES, SNACKBAR_STATUS, ToasterPriority, SnackbarDuration } from '@constants'
import { Sentry, Logger } from '@services'
import { StackActions } from '@react-navigation/native'
import { SnackbarOptions } from '../../models/toaster'

const ERROR_TOASTER_OPTIONS: SnackbarOptions = {
  priority: ToasterPriority.HIGH,
  duration: SnackbarDuration.MEDIUM,
  translate: false
}

export const PokerSetTables = observer(() => {
  const store = useStores()
  const tourneyTables = useRef(null)

  const openPokerTable = useRef(table => {
    Logger.log('openPokerTable', table)
    if (store.PokerTables.openTables?.length < MAX_OPEN_TABLES) {
      // open game table right away
      RootNavigation.navigate('PokerTableMain', {
        openTableIds: [table],
        disableAnimation: true,
      })
      if (store.NavigationState.currentRouteName !== 'Home') {
        RootNavigation.dispatch(StackActions.popToTop())
      }
    } else {
      if (table.isZoom) {
        const alreadyOpenTable = store.PokerTables.openTables?.find(openTable => openTable.uniquePlayerId === table.uniquePlayerId)
        if (alreadyOpenTable) {
          RootNavigation.navigate('PokerTableMain', {
            openTableIds: [table],
            disableAnimation: true,
          })
          if (store.NavigationState.currentRouteName !== 'Home') {
            RootNavigation.dispatch(StackActions.popToTop())
          }
        } else {
          Alert.alert(
            translate(`zoomGame.startingZoom`),
            translate(`zoomGame.couldNotStartZoom`),
          )
        }
      } else if (table.isSng) {
        Alert.alert(
          translate(`sitAndGo.sitAndGoStarting`),
          translate(`sitAndGo.couldNotStartSitAndGo`),
        )
      } else if (table.isTourney) {
        Alert.alert(
          translate(`tableTourneyMessages.tournamentStarting`),
          translate(`tableTourneyMessages.couldNotStartTourney`),
        )
      }
    }
  }).current

  const handleTourneyStarting = useRef((type, event, data) => {
    Logger.log(`Frontend - Event - ${type} - ${event} - ${JSON.stringify(data)}`)

    if (event === 'lobby-user-tourney-table-list' && data.userTourneyTable) {
      openPokerTable(data.userTourneyTable)
      tourneyTables.current = null
    } else if (event === 'current-playing-table') {
      RootNavigation.navigate('PokerTableMain', {
        openTableIds: data,
        disableAnimation: true,
      })
      if (store.NavigationState.currentRouteName !== 'Home') {
        RootNavigation.dispatch(StackActions.popToTop())
      }
    } else if (event === 'zoom-go-to-table') {
      try {
        const { zoomTable } = data

        const alreadyOpenTable = zoomTable.lobbyId === LOBBY_ID.ZOOM_GAME ? store.PokerTables.openTables?.find(table => table.uniquePlayerId === zoomTable.uniquePlayerId)
          : store.PokerTables.openTables?.find(table => table.roomId === zoomTable.roomId)
        Logger.log(`prevTable - ${JSON.stringify(alreadyOpenTable)}`)

        if (alreadyOpenTable) {
          if (store.PokerTables.isJoinSimilarInProgress && zoomTable.lobbyId === LOBBY_ID.RING_GAME) {
            store.PokerTables.setJoinSimilarInProgress(false)
          } else {
            alreadyOpenTable.changeToNewTable(zoomTable)
          }
        } else {
          if (store.PokerTables.isSoundSelected && zoomTable.lobbyId === LOBBY_ID.ZOOM_GAME) {
            AudioPlayer.playSoundNew('zoomTableOpen', false)
          }
          const listType = zoomTable.coinTypeId === 2 ? GAME_LIST_TYPE.PRACTICE_GAME : zoomTable.lobbyId === 12 ? GAME_LIST_TYPE.All_IN_OR_FOLD : GAME_LIST_TYPE.CASH_GAME
          !zoomTable.isAutoOpen && trackEventCleverTap(TRACK_EVENTS.BUYIN, store.AuthStore, {
            gameType: GameVariants[zoomTable.gameId],
            listType,
            screenName: store.NavigationState.currentRouteName || "",
            bigBlind: zoomTable.bigBlind,
            buyinAmount: zoomTable.buyInAmount,
            roomId: zoomTable.roomId
          })
          openPokerTable(zoomTable)
        }
      } catch (e) {
        console.error(e)
        Sentry.log(`Error when navigating to zoom table : ${JSON.stringify(e)}`)
      }
    }
    else if (event === 'join-zoom-game') {
      if (data?.zoomTable) {
        // If table with uniquePlayerId already exist don't open new dummy table
        // wait for join table event to replace existing table
        const alreadyOpenTable = store.PokerTables.openTables?.find(table => table.uniquePlayerId && (table.uniquePlayerId === data.zoomTable.uniquePlayerId))
        const dummyBuyInTable = store.PokerTables.openTables?.find(table => table.uniquePlayerId && (table.uniquePlayerId === data.prevUniquePlayerId))
        if (alreadyOpenTable) {
          if (data.zoomTable.isSitOutDummyTable) {
            alreadyOpenTable.sitOutState(data.zoomTable)
          }
        } else if (dummyBuyInTable) {
          dummyBuyInTable.replaceDummyBuyInTable(data.zoomTable)
        } else {
          if (store.PokerTables.isSoundSelected) {
            AudioPlayer.playSoundNew('zoomTableOpen', false)
          }
          const listType = data.zoomTable.lobbyId === 11 ? GAME_LIST_TYPE.ZOOM_GAME : data.zoomTable.coinTypeId === 2 ? GAME_LIST_TYPE.PRACTICE_GAME : data.zoomTable.lobbyId === 12 ? GAME_LIST_TYPE.All_IN_OR_FOLD : GAME_LIST_TYPE.CASH_GAME
          !data.zoomTable.isAutoOpen && trackEventCleverTap(TRACK_EVENTS.BUYIN, store.AuthStore, {
            gameType: GameVariants[data.zoomTable.gameId],
            listType,
            screenName: store.NavigationState.currentRouteName || "",
            bigBlind: data.zoomTable.bigBlind,
            buyinAmount: data.zoomTable.startingPlayerChips,
            roomId: data.zoomTable.roomId
          })
          openPokerTable(data.zoomTable)
        }
      } else if (!data.isJoinSimilar) {
        if (store.PokerTables.isJoinSimilarInProgress) {
          store.PokerTables.setJoinSimilarInProgress(false)
        }
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: data?.message || 'Sorry! could not process your Buy-In request'
        }, ERROR_TOASTER_OPTIONS)
        store.PokerTables.setJoinSimilarInProgress(false)
      }
    } else if (event === 'zoom-lobby-quit-game') {
      const openedTable = store.PokerTables.openTables?.find(table => table.uniquePlayerId === data.uniquePlayerId)
      if (openedTable) {
        openedTable.handleZoomLobbyQuit(data)
      }
    } else if (event === 'table-close-home-navigation') {
      if (store.NavigationState.currentRouteName === 'HomeNavigationModal') {
        RootNavigation.goBack()
      }
    }
    /** Exiting the tutorial if user has already joined rooms for old game server  */
    else if (event === 'table-close-tutorial') {
      const tableToExit = store.PokerTables.activeTable
      if (tableToExit && tableToExit.lobbyId === LOBBY_ID.TUTORIAL) {
        tableToExit.c.fireAnimationEvent('table-close-tutorial', { })
        Alert.alert(translate(`tutorial.alreadyJoined`), translate(`tutorial.alreadyActiveTable`), [
          {
            text: translate(`commonMessages.continue`),
            onPress: () => {
              RootNavigation.navigate('PokerTableMain', { openTableIds: null, disableAnimation: true })
            },
          },
        ])
      }
    }
  }).current

  useEffect(() => {
    (async () => {
      if (store.AuthStore.isLoggedIn && store.isSfsLobbyConnected) {
        if (Object.keys(store.zoomLobbyConnector).length > 0) {
          Object.keys(store.zoomLobbyConnector).forEach((address) => {
            if (store.isZoomLobbyConnected[address] || store.isZoomLobbyConnected[address] === undefined) {
              if (store.zoomLobbyConnector[address].listeners('zoomLobbyConnector').length === 0) {
                store.zoomLobbyConnector[address].on('zoomLobbyConnector', handleTourneyStarting)
              }
            } else {
              store.zoomLobbyConnector[address]?.removeListener('zoomLobbyConnector', handleTourneyStarting)
            }
          })
        }

      } else {
        if (Object.keys(store.zoomLobbyConnector).length > 0) {
          Object.keys(store.zoomLobbyConnector).forEach((address) => {
            store.zoomLobbyConnector[address]?.removeListener('zoomLobbyConnector', handleTourneyStarting)
          })
        }
      }

    })()
  }, [store.AuthStore.isLoggedIn, store.isSfsLobbyConnected, store.zoomLobbyCount])

  useEffect(() => {
    (async () => {
      if (store.AuthStore.isLoggedIn && store.sfsMainLobbyConnector) {
        store.sfsMainLobbyConnector.on('zoomLobbyConnector', handleTourneyStarting)
      } else {
        store.sfsMainLobbyConnector && store.sfsMainLobbyConnector.removeListener('zoomLobbyConnector', handleTourneyStarting)
      }
    })()
  }, [store.AuthStore.isLoggedIn, store.sfsMainLobbyConnector])

  useEffect(() => {
    (async () => {
      if (store.AuthStore.isLoggedIn && store.isLobbyConnected) {
        // Upon receiving this event, we should display a prompt asking
        // user whether he wants to join tournament, which is starting.
        store.lobbyConnector.on('connector', handleTourneyStarting)
        // Automatically open game tables, where user is currently playing.
        store.lobbyConnector.isConnected && (await store.PokerTables.fetchAutoOpenTables())
      } else {
        store.lobbyConnector && store.lobbyConnector.removeListener('connector', handleTourneyStarting)
      }
    })()
  }, [store.AuthStore.isLoggedIn, store.isLobbyConnected])

  useEffect(() => {
    (async () => {
      if (store.PokerTables.loadUserTables && store.isLobbyConnected) {
        // Automatically open game tables, where user is currently playing.
        await store.AuthStore.checkNewLobbyConnection()
        store.PokerTables.setLoadUserTables(false)
      }
    })()
  }, [store.PokerTables.loadUserTables, store.isLobbyConnected])

  return null
})
