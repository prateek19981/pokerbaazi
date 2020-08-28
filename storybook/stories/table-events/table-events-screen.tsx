import React, { memo, useEffect, useRef, useState } from 'react'
import { useStores } from '@models'
import { ListItem } from 'react-native-elements'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { styles } from './table-events.styles'
import { observer } from 'mobx-react-lite'
import { hash } from '@utils'

const animationEvent = [
  'dealCards',
  'showSpinner',
  'stopShowSpinner',
  'revealCards',
  'showWinning',
  'stopShowSpinner',
  'collectChips',
  'betChips',
  'showStaticChips',
  'shiftSeats',
  'resetGameTableConfig',
  'roomConfig',
  'initialCaption',
  'showCardsOnAvatar',
  'showStaticTableCards',
  'showBackCards',
  'resetUserActionBadge',
  'removeBackCards',
]

interface ScreenProps {
  tableId?: Array<number>
  route: any
}

export const Screen: React.FunctionComponent<ScreenProps> = memo(
  observer(({ route }) => {
    const store = useStores()
    const { index } = route.params
    const [logs, setLogs] = useState<{ event: string; data: any }[]>([])
    const [tableId, setTableId] = useState<string>('')
    const table = store.GameTables.get(tableId)
    const tableConnector = useRef(null)
    const [loading, setLoading] = useState<boolean>(true)
    let gameTable = useRef(null).current

    function getTable(table) {
      for (let k = 0; k < table.length; k++) {
        const ele = table[k]
        if (ele.currentPlayersCount > 2) return ele
      }
    }

    let fetchTableGroup = useRef(null).current
    const joinTableHandler = async () => {
      try {
        fetchTableGroup = await store.CashGameStore.groups.subscribe()
        fetchTableGroup()

        if (!store.CashGameStore.groups.isLoading) {
          const group = store.CashGameStore.groups.filteredList[index]
          if (!store.CashGameStore.tables.isLoading) {
            await store.CashGameStore.tables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
            const tables = store.CashGameStore.tables.filteredList
            const tableDetails: any = getTable(tables)

            const tableConnectionId = store.getTableConnectorId(
              tableDetails.roomId,
              tableDetails.tournamentId,
              +tableDetails.serverId,
              tableDetails.lobbyId,
            )

            setTableId(tableConnectionId)

            await store.initializeGameTable(
              tableConnectionId,
              tableDetails.roomId,
              tableDetails.tournamentId,
              +tableDetails.serverId,
              tableDetails.lobbyId,
            )
            gameTable = store.GameTables.get(tableConnectionId.toString())
            setLoading(false)
          }
        }
      } catch (error) {
        setLoading(false)
        console.error('Error at joinTableHandler: ', error)
      }
    }

    useEffect(() => {
      ;(async () => {
        setTimeout(async () => {
          await joinTableHandler()
        }, 600)
      })()

      return () => {
        if (store.isLoggedIn && gameTable) {
          tableConnector.current.removeAllListeners()
          // store.removeGameTableConnection(
          //   hash(`table-${gameTable.roomId}-${gameTable.tournamentId}-${gameTable.serverId}-${gameTable.gameType}`),
          // )
        }
      }
    }, [])

    useEffect(() => {
      if (table) {
        tableConnector.current = store.GameTables.get(tableId).tableConnector
        animationEvent.forEach(event => {
          tableConnector.current.on(event, data => {
            setLogs(logs => [{ event, data: data && JSON.stringify(data) }, ...logs])
          })
        })
      }
    }, [table])

    const _renderListItem = ({ item }) => (
      <ListItem
        title={item.event}
        titleStyle={styles.ListItemTitle}
        subtitle={item.data}
        subtitleStyle={styles.ListItemSubtitle}
        bottomDivider
      />
    )

    const _keyExtractor = (item, index) => `TableEvents-${index}`
    if (!loading) {
      return <FlatList data={logs} keyExtractor={_keyExtractor} renderItem={_renderListItem} />
    } else return <ActivityIndicator style={{ flex: 1 }} size="large" />
  }),
)
