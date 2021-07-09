import React, { useCallback, useEffect, useRef } from 'react'
import { Alert } from 'react-native'
import { useStores } from '@models'
import { MAX_OPEN_TABLES } from '../../models/poker-tables/poker-table-main'
import { observer } from 'mobx-react-lite'
import { RootNavigation } from '@utils'
import { translate } from '@translate'

export const PokerSetTables = observer(
  (props, ref) => {
    const store = useStores()
    const tourneyTables = useRef(null)
    const canShowAlerts = useRef(false)

    const showTourneyStartAlert = useCallback(
      table => {
        if (store.PokerTables.openTables.length < MAX_OPEN_TABLES) {
          // open game table right away
          RootNavigation.navigate('PokerTableMain', { openTableIds: [table] })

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
      }
    }).current

    useEffect(() => {
      (async() => {
        if (store.AuthDetails.isLoggedIn && store.isLobbyConnected) {

          // Upon receiving this event, we should display a prompt asking
          // user whether he wants to join tournament, which is starting.
          store.lobbyConnector.on('connector', handleTourneyStarting)

          // Automatically open game tables, where user is currently playing.
          const openTableIds = store.lobbyConnector.isConnected && await store.PokerTables.fetchAutoOpenTables()
          if (openTableIds && openTableIds.length) {
            RootNavigation.navigate('PokerTableMain', { openTableIds })
          }
        } else {

          store.lobbyConnector && store.lobbyConnector.removeListener('connector', handleTourneyStarting)

        }
      })()

    }, [store.AuthDetails.isLoggedIn, store.isLobbyConnected])

    useEffect(() => {
      (async() => {
        if (store.PokerTables.loadUserTables) {
          // Automatically open game tables, where user is currently playing.
          const openTableIds = store.lobbyConnector.isConnected && await store.PokerTables.fetchAutoOpenTables()
          if (openTableIds && openTableIds.length) {
            RootNavigation.navigate('PokerTableMain', { openTableIds })
          }
          store.PokerTables.setLoadUserTables(false)
        }
      })()

    }, [store.PokerTables.loadUserTables])

    return null

  }, {
    forwardRef: true,
  },
)
