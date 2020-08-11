import React, { useEffect, useRef, useState, useContext } from 'react'
import { Text, View, TouchableOpacity, ScrollView } from 'react-native'
import { styles } from './multiple-tables.styles'
import { useStores } from '../../../app/models'
import TableContext from './context'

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

interface MultipleTablesProps {
  tableId?: Array<number>,
  route: any
}
export const MultipleTables: React.FunctionComponent<MultipleTablesProps> = ({ route }) => {
  const store = useStores()
  const leaveTable = useContext(TableContext)
  const { tableId } = route.params
  const [logs, setLogs] = useState<string[]>([])
  const tableConnector = useRef(store.GameTables.get(tableId).tableConnector).current

  useEffect(() => {
    animationEvent.forEach(ele => {
      tableConnector.on(ele, data => {
        setLogs(logs => ['TimeStamp: ' + new Date().toISOString() + '\n Event: ' + ele + '', ...logs])
      })
    })
    return () => tableConnector.removeAllListeners()
  }, [])

  const _renderListItem = (item, index) => {
    return (
      <View key={`MultipleTables-${index}`} style={styles.ListItem}>
        <Text style={styles.Logs}>{item}</Text>
      </View>
    )
  }

  return (
    <View style={styles.TableContainer}>
      <Text style={styles.TableId}>TableId: {tableId}</Text>
      <TouchableOpacity
        style={styles.ExitButton}
        onPress={() => leaveTable(tableId)}
      >
        <Text>Exit</Text>
      </TouchableOpacity>
      <ScrollView style={styles.ListContainer}>
        {logs.map((item, index) => _renderListItem(item, index))}
      </ScrollView>
    </View>
  )
}
