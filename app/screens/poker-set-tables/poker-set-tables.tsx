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
        // FIXME: Is this really <= ? Maybe we need < ?
        if (store.PokerTables.openTables.length <= MAX_OPEN_TABLES) {
          Alert.alert(
            'Tournament starting',
            'The tournament is now starting. Would you like to open game table right away?',
            [
              {
                text: 'Yes',
                onPress: () => {
                  // FIXME: Make sure that navigate will work given openTableIds is different from the previous value
                  RootNavigation.navigate('PokerTableMain', { openTableIds: table })
                },
                style: 'default',
              },
              {
                text: 'No',
                onPress: () => {},
                style: 'destructive',
              },
            ],
          )
        } else {
          // FIXME: Make sure we're not receiving multiple tourney tables with userTourneyTableList - discuss with Avneet
          const buttons = store.PokerTables.openTables.map((table, index): AlertButton => ({
            text: `Table-${index + 1}`,
            onPress: () => {
              store.PokerTables.exitTable(table)
              RootNavigation.navigate('PokerTableMain', { openTableIds: table })
            },
            style: 'destructive',
          }))
          Alert.alert(
            'Tournament starting',
            'The tournament is now starting. Would you like to replace one of your open tables with this tournament?',
            [
              ...buttons,
              {
                text: 'No',
                onPress: () => {},
                style: 'destructive',
              },
            ],
          )
        }
      },
      [store.PokerTables.openTables],
    )

    const handleTourneyStarting = useRef(table => {
      if (canShowAlerts.current) {
        // If we receive tourney start event AFTER splash screen is hidden, we can show the alert right away.
        showTourneyStartAlert(table)
        tourneyTables.current = null
      } else {
        // If we receive tourney start event BEFORE splash screen is hidden, we should postpone alert display and remember tables.
        tourneyTables.current = table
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
        if (store.AuthDetails.isLoggedIn) {

          // Upon receiving this event, we should display a prompt asking
          // user whether he wants to join tournament, which is starting.
          store.lobbyConnector.on('userTourneyTableList', handleTourneyStarting)

          // Automatically open game tables, where user is currently playing.
          const openTableIds = await store.PokerTables.fetchAutoOpenTables()
          if (openTableIds && openTableIds.length)
            RootNavigation.navigate('PokerTableMain', { openTableIds })

        } else {
          store.lobbyConnector && store.lobbyConnector.removeListener('userTourneyTableList', handleTourneyStarting)
        }
      })()
    }, [store.AuthDetails.isLoggedIn])

    return null

  }, {
    forwardRef: true,
  },
)
