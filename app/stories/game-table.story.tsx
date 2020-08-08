import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../storybook/views'
import { Text, View, TouchableOpacity } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import React, { useEffect, useRef, useState } from 'react'
import Animated from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '../models'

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
  leaveTable
  state
}
const Tab = createMaterialTopTabNavigator()

const GameTable: React.FunctionComponent<GameTable> = ({ route }) => {
  const store = useStores()
  const { table, leaveTable } = route.params
  const tableConnector = useRef(store.GameTables.get(table.tableId)).current
  console.log(route)
  useEffect(() => {
    animationEvent.forEach(ele => {
      tableConnector.on(ele, data => console.log(data))
    })
  }, [])

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 250 }}>
      <TouchableOpacity
        style={{
          backgroundColor: '#00a6fb',
          borderWidth: 2,
          borderRadius: 5,
          justifyContent: 'center',
          alignItems: 'center',
          height: 40,
          width: 100,
        }}
        onPress={() => {
          route.params.leaveTable('id')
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
  tables?: Array<string>
  setTables?: (arg) => void
}

export const TableTabBar: React.FunctionComponent<HeaderProps> = ({
  state,
  descriptors,
  navigation,
  position,
  tables,
  setTables,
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
            style={{
              borderWidth: 2,
              borderRadius: 40,
              width: 60,
              height: 40,
              justifyContent: 'center',
              alignItems: 'center',
              marginHorizontal: 20,
            }}
          >
            <Animated.Text style={{}}>{`Table ${index + 1}`}</Animated.Text>
          </TouchableOpacity>
        )
      })}
      {state.routes.length < 3 ? (
        <TouchableOpacity
          style={{
            borderWidth: 2,
            borderRadius: 40,
            width: 60,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() =>
            setTables([...tables, { title: `Table ${state.routes.length + 1}`, id: 'id' }])
          }
        >
          <Text style={{}}>Join Similar</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={{
            borderWidth: 2,
            borderRadius: 40,
            width: 60,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => setTables(tables.slice(0, 1))}
        >
          <Text style={{}}>Leave</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

storiesOf('Poker Story', module).add('Game Table Story', () => {
  const [tables, setTables] = useState<any>([])
  const store = useStores()
  // const [id, setId] = useState([])

  useEffect(() => {
    ;(async () => {
      const tableId = await store.createGameTableConnection(1, 1, 1, 1)
      console.log('tableId', tableId)
      setTables([{ title: 'Table 1', tableId }])
    })()

    // setId([...id, tableId])
  }, [])

  const joinSimilar = async (id, data) => {
    const res = await store.GameTables.get(id).similarTableRequest(1, 1, 1)
    const tableId = store.createGameTableConnection(1, 1, 1, 1)
    // setTables([...tables, { title: 'Table', id: id }])
  }

  const leaveTable = id => {
    setTables(tables.filter((ele, index) => ele.tableId !== id))
    // store.removeTable(id)
  }
  if (!tables.length) return null

  return (
    <Story>
      <UseCase text="Game Table">
        <Tab.Navigator
          tabBar={props => (
            <TableTabBar
              {...props}
              tables={tables}
              setTables={setTables}
              joinSimilar={joinSimilar}
            />
          )}
        >
          {tables.map((table, index) => {
            return (
              <Tab.Screen
                key={`table_${index}`}
                name={table.title}
                component={GameTable}
                initialParams={{ table: table, leaveTable: leaveTable }}
              />
            )
          })}
        </Tab.Navigator>
      </UseCase>
    </Story>
  )
})
