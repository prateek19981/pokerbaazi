import React, { useEffect, useRef, useState } from 'react'
import { Text, View, FlatList } from 'react-native'
import { styles } from './table-events.styles'
import { useStores } from '../../../app/models'
import { ListItem } from 'react-native-elements'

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
        const time = new Date().getTime()
        setLogs(logs => [{ event, time, data: data && JSON.stringify(data) }, ...logs])
      })
    })
    return () => tableConnector.removeAllListeners()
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
