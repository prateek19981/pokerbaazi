import React, { useEffect, useRef } from 'react'
import { Alert } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { RootNavigation } from '@utils'
import { translate } from '@translate'

import { MAX_OPEN_TABLES } from '@constants'
import { Sentry } from '@services'
import { Logger } from '../../services/logger'

export const PokerSetTables = observer(
  () => {
    const store = useStores()
    const tourneyTables = useRef(null)
    const receivedOpenTable = useRef({ newGameEngine: false, currentGameEngine: false })
    const openTableList = useRef([])

    const openPokerTable = useRef(table => {
      if (store.PokerTables.openTables.length < MAX_OPEN_TABLES) {
        // open game table right away
        RootNavigation.navigate('PokerTableMain', { openTableIds: [table], disableAnimation: true })

      } else {
        if (table.isZoom) {
          const alreadyOpenTable = store.PokerTables.openTables.find(openTable => openTable.uniquePlayerId === table.uniquePlayerId)
          if (alreadyOpenTable) {
            RootNavigation.navigate('PokerTableMain', { openTableIds: [table], disableAnimation: true })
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
        } else {
          Alert.alert(
            translate(`tableTourneyMessages.tournamentStarting`),
            translate(`tableTourneyMessages.couldNotStartTourney`),
          )
        }
      }
    }).current

    const handleTourneyStarting = useRef((type, event, data) => {
      if (event === 'lobby-user-tourney-table-list' && data.userTourneyTable) {
        openPokerTable(data.userTourneyTable)
        tourneyTables.current = null
      } else if (event === 'current-playing-table') {
        receivedOpenTable.current[data.engineType] = true
        openTableList.current.push(...data.openTableList)
        if (
          (receivedOpenTable.current.newGameEngine || store.isNewServerFull || !store.isSfsLobbyConnected) &&
          receivedOpenTable.current.currentGameEngine &&
          openTableList.current.length > 0
        ) {
          RootNavigation.navigate('PokerTableMain', { openTableIds: openTableList.current, disableAnimation: true })
          openTableList.current = []
        }
      } else if (event === 'zoom-go-to-table') {
        Logger.addLog(`Event Zoom go to table - ${JSON.stringify(data)}`)
        store.HomeCashGamesGroupsStore.setZoomTableData(data)
        try {
          const dummyTable = store.PokerTables.openTables.find(table => table.roomId === `Dummy_${data.uniquePlayerId}`)
          const prevTable = store.PokerTables.openTables.find((table) => table.roomId === data.previousTableName)
          Logger.addLog(`prevTable - ${JSON.stringify(prevTable)}`)
          if (dummyTable) {
            dummyTable.replaceDummyTable(data)
          } else if (prevTable) {
            prevTable.changeToNewTable(data)
          } else {
            RootNavigation.navigate('SwitchTabs', {
              screen: 'PokerTableMain',
              params: {
                openTableIds: [
                  {
                    roomId: data.tableName,
                    serverAddress: data.serverAddress,
                    newGameEngine: true,
                    gameId: data.miniGameTypeId,
                    id: `${data.uniquePlayerId}`,
                    lobbyId: 11,
                    uniquePlayerId: data.uniquePlayerId,
                    zoomConfigId: data.zoomConfigId,
                    startingPlayerChips: data.startingPlayerChips,
                    isSitoutDummyTable: data.isSitoutDummyTable
                  },
                ],
                disableAnimation: true,
              }
            })
          }
        } catch (e) {
          // if (openingTable) {
          //   setOpeningTable(false)
          // }
          Sentry.log(`Error when navigating to zoom table : ${JSON.stringify(e)}`)
        }
      }
      else if (event === 'join-zoom-game') {
        if (data.isSuccess) {
          const alreadyOpenTable = store.PokerTables.openTables.find(table => table.uniquePlayerId === data.uniquePlayerId)
          // const dummyBuyIn = store.PokerTables.openTables.find(table => table.roomId?.includes(`Zoom-buy-in`) && table.zoomConfigId === data.zoomConfigId)
          if (alreadyOpenTable) {
            return
          }
          // if (dummyBuyIn) {
          //   dummyBuyIn.replaceDummyBuyInTable(data)
          //   return
          // }
          RootNavigation.navigate('SwitchTabs', {
            screen: 'PokerTableMain',
            params: {
              openTableIds: [
                {
                  roomId: `Dummy_${data.uniquePlayerId}`,
                  serverAddress: '',
                  newGameEngine: true,
                  gameId: data.miniGameTypeId,
                  id: `${data.uniquePlayerId}`,
                  lobbyId: 11,
                  uniquePlayerId: data.uniquePlayerId,
                  zoomConfigId: data.zoomConfigId,
                  startingPlayerChips: data.playerChips,
                  isSitoutDummyTable: data.isSitoutDummyTable
                },
              ],
              disableAnimation: true,
            }
          })
        } else {
          const message = data.message ?? "You have already joined this zoom lobby. Table will be opened soon."
          if (!store.PokerTables.isFocused) {
            Alert.alert(
              message,
            )
          }
          Sentry.log(`Cannot Join Table : ${message}`)
          // setOpeningTable(false)
        }
      } else if (event === 'zoom-lobby-quit-game') {
        // const openedTable = store.PokerTables.openTables.find(table => table.uniquePlayerId === data.uniquePlayerId)
        // if (openedTable) {
        //   openedTable.handleZoomLobbyQuit()
        // }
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
                store.zoomLobbyConnector[address].removeListener('zoomLobbyConnector', handleTourneyStarting)
              }
            })
          }

        } else {
          if (Object.keys(store.zoomLobbyConnector).length > 0) {
            Object.keys(store.zoomLobbyConnector).forEach((address) => {
              store.zoomLobbyConnector[address].removeListener('zoomLobbyConnector', handleTourneyStarting)
            })
          }
        }

      })()
    }, [store.AuthStore.isLoggedIn, store.isSfsLobbyConnected, store.zoomLobbyCount])

    useEffect(() => {
      if (store.AuthStore.isLoggedIn && store.isSfsLobbyConnected) {
        store.sfsLobbyConnector.on('sfsConnector', handleTourneyStarting)
      } else {
        store.sfsLobbyConnector && store.sfsLobbyConnector.removeListener('sfsConnector', handleTourneyStarting)
      }
    }, [store.AuthStore.isLoggedIn, store.isSfsLobbyConnected])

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
        if (store.PokerTables.loadUserTables) {
          // Automatically open game tables, where user is currently playing.
          store.lobbyConnector.isConnected && (await store.PokerTables.fetchAutoOpenTables())
          store.PokerTables.setLoadUserTables(false)
        }
      })()
    }, [store.PokerTables.loadUserTables])

    return null
  },
  {
    forwardRef: true,
  },
)
