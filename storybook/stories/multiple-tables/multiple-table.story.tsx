import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Text, View, TouchableOpacity, StyleSheet, ViewStyle, TextStyle, ScrollView } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import React, { useEffect, useRef, useState } from 'react'
import Animated from 'react-native-reanimated'
import { useStores } from '../../../app/models'

declare const module

const blue = '#00a6fb'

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

interface GameTable {
  leaveTable?: (args) => void
  tableId?: number
}

const styles = StyleSheet.create({
  TableContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // height: 250,
  } as ViewStyle,

  TableId: {
    fontSize: 16,
    margin: 25,
    color: blue,
  } as TextStyle,

  Logs: {
    fontSize: 14,
    padding: 15,
  } as TextStyle,

  ExitButton: {
    backgroundColor: blue,
    borderWidth: 2,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    width: 100,
    marginHorizontal: 10,
  } as ViewStyle,

  HeaderTab: {
    borderWidth: 2,
    borderRadius: 40,
    width: 60,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
  } as ViewStyle,

  JoinSimilarButton: {
    borderWidth: 2,
    borderRadius: 40,
    width: 60,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  JoinSimilarText: {
    textAlign: 'center',
    fontSize: 12,
  } as TextStyle,

  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  } as ViewStyle,
})

const Tab = createMaterialTopTabNavigator()

const GameTable: React.FunctionComponent<GameTable> = props => {
  const store = useStores()
  const { tableId, leaveTable } = props
  const [logs, setLogs] = useState<string>('')
  const [resData, setResData] = useState<string>('')
  const tableConnector = useRef(store.GameTables.get(tableId + '').tableConnector).current

  useEffect(() => {
    animationEvent.forEach(ele => {
      tableConnector.on(ele, data => {
        setLogs(log => log.concat(' Event: ' + ele + '\n'))
        setResData(res => res.concat(JSON.stringify(data)))
      })
    })
    return () => tableConnector.removeAllListeners()
  }, [])

  const eventScrollView = useRef(null)
  const dataScrollView = useRef(null)
  return (
    <View style={styles.TableContainer}>
      <Text style={styles.TableId}>
        TableId: {tableId} {'\nTimeStamp: ' + new Date().toISOString()}
      </Text>

      <View style={styles.subHeader}>
        <Text>Event</Text>
        <Text>Data</Text>
      </View>
      <View style={{ flexDirection: 'row', margin: 15, height: 300, width: '100%' }}>
        <ScrollView
          ref={eventScrollView}
          onContentSizeChange={() => eventScrollView.current.scrollToEnd({ animated: true })}
        >
          <Text style={styles.Logs}>{logs}</Text>
        </ScrollView>
        <ScrollView
          ref={dataScrollView}
          onContentSizeChange={() => dataScrollView.current.scrollToEnd({ animated: true })}
        >
          <Text style={styles.Logs}>{resData}</Text>
        </ScrollView>
      </View>
      <TouchableOpacity
        style={styles.ExitButton}
        onPress={() => {
          leaveTable(tableId)
        }}
      >
        <Text>Exit</Text>
      </TouchableOpacity>
    </View>
  )
}

interface Navigation {
  navigate?: (arg) => void
  emit?: (arg) => any
}

interface State {
  routes?: Array<any>
  index?: number
}

interface HeaderProps {
  state?: State
  navigation?: Navigation
  setTables?: (arg) => void
  joinSimilar?: () => Promise<number>
}

export const TableTabBar: React.FunctionComponent<HeaderProps> = ({ state, navigation, joinSimilar }) => {
  return (
    <View style={{ flexDirection: 'row', height: 50, margin: 15 }}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          })

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name)
          }
        }

        return (
          <TouchableOpacity
            key={`tab${index}`}
            onPress={onPress}
            style={[styles.HeaderTab, isFocused && { borderColor: blue }]}
          >
            <Animated.Text style={{}}>{`Table${index + 1}`}</Animated.Text>
          </TouchableOpacity>
        )
      })}
      {state.routes.length < 3 && (
        <TouchableOpacity
          style={styles.JoinSimilarButton}
          onPress={async () => {
            const id = await joinSimilar()
            id && navigation.navigate(`Table_${id}`)
          }}
        >
          <Text style={styles.JoinSimilarText}>Join Similar</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

storiesOf('Poker Story', module).add('Game Table Story', () => {
  const [tableId, setTableId] = useState<Array<number>>([])
  const store = useStores()

  useEffect(() => {
    ;(async () => {
      // const authToken = await store.authenticateUser({ userName: 'sourav24071998', password: 'Test@123456' })
      // setTimeout(async () => {
      const tableId = await store.createGameTableConnection(103336, 1, 1, 1)
      setTableId(table => table.concat([tableId]))
      // }, 3000)
    })()
  }, [])

  const joinSimilar = async () => {
    const currentTableId = tableId[tableId.length - 1] + ''
    const id = await store.GameTables.get(currentTableId).getSimilarTable()
    if (id) {
      setTableId(table => [...table, id])
      return id
    }
    return null
  }
  const leaveTable = id => {
    if (tableId.length > 1) {
      setTableId(table => table.filter((ele, index) => ele !== id))
      store.removeGameTableConnection(id)
    } else console.log('Cannot leave table')
  }

  if (!tableId.length) return null

  return (
    <Story>
      <UseCase text="Game Table">
        <Tab.Navigator tabBar={props => <TableTabBar {...props} joinSimilar={joinSimilar} />}>
          {tableId.map((id, index) => {
            return (
              <Tab.Screen
                key={`table_${id}`}
                name={`Table_${id}`}
                children={props => <GameTable {...props} leaveTable={leaveTable} tableId={id} />}
              />
            )
          })}
        </Tab.Navigator>
      </UseCase>
    </Story>
  )
})
