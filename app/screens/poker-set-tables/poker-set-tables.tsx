import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { Alert, AlertButton } from 'react-native'
import { useStores } from '@models'
import { MAX_OPEN_TABLES } from '../../models/poker-tables/poker-table-main'
import { observer } from 'mobx-react-lite'
import { RootNavigation } from '@utils'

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
          Alert.alert(
            'Tournament starting',
            'You have a new tournament starting but we could not open it since you are already playing on 3 tables. Kindly close some tables and join your tournament by going to the tournament lobby.',
          )
        }
      },
      [store.PokerTables.openTables],
    )

    const handleTourneyStarting = useRef((type, event, data) => {
      if (event === 'lobby-user-tourney-table-list' && data.userTourneyTable) {
        if (canShowAlerts.current) {
          // If we receive tourney start event AFTER splash screen is hidden, we can show the alert right away.
          showTourneyStartAlert(data.userTourneyTable)
          tourneyTables.current = null
        } else {
          // If we receive tourney start event BEFORE splash screen is hidden, we should postpone alert display and remember tables.
          tourneyTables.current = data.userTourneyTable
        }
      }
    }).current

    const showTourneyAlerts = useRef(() => {
      // We need to make canShowAlerts always true here because of multiple events in case of tournament table.
      // We can get 'userTourneyTableList' event when app is running.
      canShowAlerts.current = true
      if (tourneyTables.current) {
        // If we already have tourney tables AFTER splash hid, we can show the alert right away.
        showTourneyStartAlert(tourneyTables.current)
        tourneyTables.current = null
      }
    }).current

    useImperativeHandle(ref, () => ({ showTourneyAlerts }))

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
