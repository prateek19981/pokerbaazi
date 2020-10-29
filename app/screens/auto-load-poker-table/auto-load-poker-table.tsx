import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { Alert, AlertButton } from 'react-native'
import { useStores } from '@models'
import { AutoLoadPokerTableProps } from './auto-load-poker-table.props'
import { MAX_OPEN_TABLES } from '../../models/poker-tables/poker-table-main'
import { observer } from 'mobx-react-lite'

const AutoLoadPokerTableComponent = observer(
  forwardRef((props: AutoLoadPokerTableProps, ref) => {
    const store = useStores()
    const openTables = store.PokerTables.openTables
    const { getNavigation } = props

    const openTableListener = table => {
      if (openTables.length <= MAX_OPEN_TABLES) {
        Alert.alert(
          'Tournament starting',
          'The tournament is now starting. Would you like to open game table right away?',
          [
            {
              text: 'Yes',
              onPress: () => {
                getNavigation().navigate('PokerTableMain', { openTableIds: table })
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
        const buttons = openTables.map(
          (table, index): AlertButton => ({
            text: `Table-${index + 1}`,
            onPress: () => {
              store.PokerTables.exitTable(table)
              getNavigation().navigate('PokerTableMain', { openTableIds: table })
            },
            style: 'destructive',
          }),
        )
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
    }

    const getUserOpenTableList = useRef(() => {
      store.PokerTables.getUserOpenTableList()
    }).current

    useImperativeHandle(ref, () => ({ getUserOpenTableList }))

    useEffect(() => {
      store.lobbyConnector.on('openPokerTable', openTableListener)

      // TODO : need an alternate for setTimeout
      // - Reason - Alert is blocking the splash screen hide
      // setTimeout(store.PokerTables.getUserOpenTableList, 0)

      return () => {
        store.lobbyConnector && store.lobbyConnector.removeListener('openPokerTable', openTableListener)
      }
    }, [])

    useEffect(() => {
      const navigation = getNavigation()
      const openTableIds = store.PokerTables.autoOpenTables

      if (openTableIds && openTableIds.length) navigation.navigate('PokerTableMain', { openTableIds })
    }, [store.PokerTables.autoOpenTables])

    return null
  }),
)

export const AutoLoadPokerTable = memo(AutoLoadPokerTableComponent)
