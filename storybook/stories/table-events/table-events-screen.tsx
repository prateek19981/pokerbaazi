import React, { useEffect, useRef, useState } from 'react'
import { useStores } from '@models'
import { ListItem } from 'react-native-elements'
import { FlatList, Text, View } from 'react-native'
import { colors } from '@theme'
import { styles } from './table-events.styles'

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

export const Screen: React.FunctionComponent<ScreenProps> = ({ route }) => {
  const store = useStores()
  const { tableId } = route.params
  const [logs, setLogs] = useState<{ event: string; data: any }[]>([])
  const tableConnector = useRef(store.GameTables.get(tableId).tableConnector).current

  useEffect(() => {
    animationEvent.forEach(event => {
      tableConnector.on(event, data => {
        setLogs(logs => [{ event, data: data && JSON.stringify(data) }, ...logs])
      })
    })
    return () => {
      tableConnector.removeAllListeners()
      const table = store.GameTables.get(tableId)
      table && table.disconnectGameSocket()
    }
  }, [])

  const _renderListItem = ({ item }) => (
    <ListItem
      title={item.event}
      titleStyle={styles.ListItemTitle}
      subtitle={item.data}
      subtitleStyle={styles.ListItemSubtitle}
      bottomDivider
    />
  )

  const _renderHeader = () => (
    <View style={styles.ListHeader}>
      <Text style={styles.ListHeaderTitle}>TableId: {tableId}</Text>
    </View>
  )

  const _keyExtractor = (item, index) => `TableEvents-${index}`
  return (
    <FlatList
      data={logs}
      ListHeaderComponent={_renderHeader}
      keyExtractor={_keyExtractor}
      renderItem={_renderListItem}
    />
  )
}
