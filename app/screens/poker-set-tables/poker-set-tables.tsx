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
      console.log('openPokerTable', table)
      if (store.PokerTables.openTables.length < MAX_OPEN_TABLES) {
        // open game table right away
        RootNavigation.navigate('SwitchTabs', {
          screen: 'PokerTableMain',
          params: {
            openTableIds: [table],
            disableAnimation: true,
          }
        })
        // RootNavigation.navigate('PokerTableMain', { openTableIds: [table], disableAnimation: true })

      } else {
        if (table.isZoom) {
          const alreadyOpenTable = store.PokerTables.openTables.find(openTable => openTable.uniquePlayerId === table.uniquePlayerId)
          if (alreadyOpenTable) {
            RootNavigation.navigate('SwitchTabs', {
              screen: 'PokerTableMain',
              params: {
                openTableIds: [table],
                disableAnimation: true,
              }
            }) } else {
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
          RootNavigation.navigate('SwitchTabs', {
            screen: 'PokerTableMain',
            params: {
              openTableIds: [openTableList.current],
              disableAnimation: true,
            }
          })
          openTableList.current = []
        }
      } else if (event === 'zoom-go-to-table') {
        Logger.addLog(`Event Zoom go to table - ${JSON.stringify(data)}`)
        try {
          const { zoomTable } = data
          const alreadyOpenTable = store.PokerTables.openTables.find(table => table.uniquePlayerId === zoomTable.uniquePlayerId)

          Logger.addLog(`prevTable - ${JSON.stringify(alreadyOpenTable)}`)

          if (alreadyOpenTable) {
            alreadyOpenTable.changeToNewTable(zoomTable)
          } else {
            openPokerTable(zoomTable)
          }
        } catch (e) {
          Sentry.log(`Error when navigating to zoom table : ${JSON.stringify(e)}`)
        }
      }
      else if (event === 'join-zoom-game') {
        if (data?.zoomTable) {
          // If table with uniquePlayerId already exist don't open new dummy table
          // wait for join table event to replace existing table
          const alreadyOpenTable = store.PokerTables.openTables.find(table => table.uniquePlayerId === data.zoomTable.uniquePlayerId)
          const dummyBuyInTable = store.PokerTables.openTables.find(table => table.roomId?.includes('Zoom-buy-in') && table.zoomConfigId === data.zoomTable.zoomConfigId)
          if (alreadyOpenTable) {
          } else if (dummyBuyInTable) {
            dummyBuyInTable.replaceDummyBuyInTable(data.zoomTable)
          } else {
            openPokerTable(data.zoomTable)
          }
        }
      } else if (event === 'zoom-lobby-quit-game') {
        const openedTable = store.PokerTables.openTables.find(table => table.uniquePlayerId === data.uniquePlayerId)
        if (openedTable) {
          openedTable.handleZoomLobbyQuit()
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
