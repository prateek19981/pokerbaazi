import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Text, View, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import React, { useEffect, useRef, useState } from 'react'
import Animated from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '../../../app/models'

declare const module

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
  tableId?: Array<number>
  route
}

const styles = StyleSheet.create({
  TableContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 250,
  } as ViewStyle,

  // eslint-disable-next-line react-native/no-color-literals
  TableId: {
    fontSize: 16,
    padding: 15,
    color: '#00a6fb',
  } as TextStyle,

  Logs: {
    fontSize: 16,
    padding: 15,
  } as TextStyle,

  // eslint-disable-next-line react-native/no-color-literals
  ExitButton: {
    backgroundColor: '#00a6fb',
    borderWidth: 2,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    width: 100,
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
})

const Tab = createMaterialTopTabNavigator()

const GameTable: React.FunctionComponent<GameTable> = ({ route }) => {
  const store = useStores()
  const { tableId, leaveTable, table } = route.params
  const [logs, setLogs] = useState<string>('')
  const tableConnector = useRef(store.GameTables.get(tableId).tableConnector).current

  useEffect(() => {
    animationEvent.forEach(ele => {
      tableConnector.on(ele, data => {
        setLogs('TimeStamp: ' + new Date().toISOString() + '\n Event: ' + ele + '')
      })
    })
    return () => tableConnector.removeAllListeners()
  }, [])

  return (
    <View style={styles.TableContainer}>
      <Text style={styles.TableId}>TableId: {tableId}</Text>
      <Text style={styles.Logs}>{logs}</Text>

      <TouchableOpacity
        style={styles.ExitButton}
        onPress={() => {
          console.log(table, table.length)
          table.length > 1 && leaveTable(tableId)
        }}
      >
        <Text>Exit</Text>
      </TouchableOpacity>
    </View>
  )
}

const { multiply, Extrapolate } = Animated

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
  descriptors?: object
  navigation?: Navigation
  position?: number
  tableId?: Array<number>
  setTables?: (arg) => void
  joinSimilar?: () => Promise<number>
}

export const TableTabBar: React.FunctionComponent<HeaderProps> = ({
  state,
  descriptors,
  navigation,
  position,
  tableId,
  joinSimilar,
}) => {
  const navigationApp = useNavigation()
  const [isCrossFadeAnim, triggerCrossFadeAnim] = useState<boolean>(true)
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
            style={[styles.HeaderTab, isFocused && { borderColor: '#00a6fb' }]}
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
      // await store.CashGameStore.groups.getCashGameGroupList()
      const tableId = await store.createGameTableConnection(103336, 1, 1, 1)
      setTableId(table => table.concat([tableId]))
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
    // if (tableId.length > 1) {
    setTableId(table => table.filter((ele, index) => ele !== id))
    store.removeGameTableConnection(id)
    // } else console.log('Cannot leave table')
  }

  if (!tableId.length) return null

  return (
    <Story>
      <UseCase text="Game Table">
        <Tab.Navigator tabBar={props => <TableTabBar {...props} tableId={tableId} joinSimilar={joinSimilar} />}>
          {tableId.map((id, index) => {
            return (
              <Tab.Screen
                key={`table_${id}`}
                name={`Table_${id}`}
                component={GameTable}
                initialParams={{ leaveTable, joinSimilar, tableId: id, table: tableId }}
              />
            )
          })}
        </Tab.Navigator>
      </UseCase>
    </Story>
  )
})
