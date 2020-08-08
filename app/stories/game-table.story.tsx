import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../storybook/views'
import { Text, View, TouchableOpacity } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import React, { useEffect, useState } from 'react'
import Animated from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'

declare const module
const Tab = createMaterialTopTabNavigator()
const GameTable: React.FunctionComponent = () => {
  // const {}
  useEffect(() => {}, [])
  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity onPress={() => {}}>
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
    <View style={{ flexDirection: 'row' }}>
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
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => setTables(tables.concat(`Table ${state.routes.length + 1}`))}
        >
          <Text style={{}}>Join Similar</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={{
            borderWidth: 2,
            borderRadius: 40,
            width: 60,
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
  const [tables, setTables] = useState([{ title: 'Table 1', tableId: '' }])
  const joinSimilar = async () => {
    const res = await store.getSimilarTable()
    const id = store.createTable(res)
    setTables([...tables, { title: 'Table', id: id }])
  }

  const leaveTable = id => {
    tables.forEach((ele, index) => {
      ele.tableId === id && tables.splice(index, 1)
    })
  }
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
                name={table}
                component={props => <GameTable table={table} />}
              />
            )
          })}
        </Tab.Navigator>
      </UseCase>
    </Story>
  )
})
