import React, { useCallback, useEffect, useRef } from 'react'
import { Alert } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { parseBool, RootNavigation } from '@utils'
import { translate } from '@translate'

import { MAX_OPEN_TABLES } from '@constants'
import { Api } from '@services'

export const PokerSetTables = observer(() => {
  const store = useStores()
  const tourneyTables = useRef(null)
  const sessionId = store.AuthStore.sessionId

  useEffect(() => {
    (async() => {
      console.log('sessionId', sessionId)
      if (sessionId && sessionId !== '') {
        const locationResult = await Api.gameLoginLocationCheck(sessionId)
        console.log('checkLocation locationResult', locationResult)
        if (locationResult?.kind === 'ok') {
          const isLocationAllowed = parseBool(locationResult?.msg?.['is_location_allowed'])
          if (!isLocationAllowed) {
            store.AuthStore.setLocationAllowed(false)
          } else {
            store.AuthStore.setLocationAllowed(true)
          }
        }
      }
    })()
  }, [sessionId])

  const showTourneyStartAlert = useCallback(
    table => {
      if (store.PokerTables.openTables.length < MAX_OPEN_TABLES) {
        // open game table right away
        RootNavigation.navigate('PokerTableMain', { openTableIds: [table], disableAnimation: true })

      } else {
        if (table.isSng) {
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
    },
    [store.PokerTables.openTables],
  )

  const handleTourneyStarting = useRef((type, event, data) => {
    if (event === 'lobby-user-tourney-table-list' && data.userTourneyTable) {
      showTourneyStartAlert(data.userTourneyTable)
      tourneyTables.current = null
    } else if (event === 'current-playing-table') {
      RootNavigation.navigate('PokerTableMain', { openTableIds: data, disableAnimation: true })
    }
  }).current

  useEffect(() => {
    (async() => {
      if (store.AuthStore.isLoggedIn && store.isLobbyConnected) {
        // Upon receiving this event, we should display a prompt asking
        // user whether he wants to join tournament, which is starting.
        store.lobbyConnector.on('connector', handleTourneyStarting)
        // Automatically open game tables, where user is currently playing.
        store.lobbyConnector.isConnected && await store.PokerTables.fetchAutoOpenTables()
      } else {
        store.lobbyConnector && store.lobbyConnector.removeListener('connector', handleTourneyStarting)
      }
    })()

  }, [store.AuthStore.isLoggedIn, store.isLobbyConnected])

  useEffect(() => {
    (async() => {
      if (store.PokerTables.loadUserTables) {
        // Automatically open game tables, where user is currently playing.
        store.lobbyConnector.isConnected && await store.PokerTables.fetchAutoOpenTables()
        store.PokerTables.setLoadUserTables(false)
      }
    })()
  }, [store.PokerTables.loadUserTables])

  return null

}, {
  forwardRef: true,
},
)
