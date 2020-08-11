import React, { useEffect, useLayoutEffect, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Text, View, TouchableOpacity, Alert } from 'react-native'
import { Story } from '../../views'
import { useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '../../../app/models'
import { Screen } from './screen'
import Plus from './assets/plus.svg'
import Minus from './assets/minus.svg'
import { styles } from './common.styles'

declare const module

const Tab = createMaterialTopTabNavigator()

storiesOf('Poker Story', module).add('Table Events', () => {
  const [tableId, setTableId] = useState<Array<number>>([])
  const store = useStores()
  const navigation = useNavigation()

  useEffect(() => {
    ;(async () => {
      if (store.isLoggedIn) {
        const tableId = await store.createGameTableConnection(103339, 1, 1, 1)
        setTableId(table => table.concat([tableId]))
      }
    })()
  }, [])

  const joinSimilar = async () => {
    const currentTableId = tableId[tableId.length - 1] + ''
    const table = await store.GameTables.get(currentTableId)
    const tableID = await table.getSimilarTable()
    if (tableID) {
      setTableId(table => [...table, tableID])
      return tableID
    } else {
      Alert.alert("Didn't find a similar table")
    }
    return null
  }

  const leaveTable = id => {
    if (tableId.length > 1) {
      setTableId(table => table.filter((ele) => ele !== id))
      store.removeGameTableConnection(id)
    } else console.log('Cannot leave table')
  }

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.HeaderRight}>
          <TouchableOpacity
            onPress={async () => {
              if (tableId.length < 3) {
                const id = await joinSimilar()
                id && navigation.navigate(`Table_${id}`)
              }
            }}
          >
            <Plus fill={'white'}/>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={async () => {
              leaveTable(tableId[tableId.length - 1])
            }}
          >
            <Minus fill={'white'}/>
          </TouchableOpacity>
        </View>
      )
    })
  })

  return (
    <Story>
      {
        (store.isLoggedIn && tableId.length) ? (
          <Tab.Navigator>
            {tableId.map((id, index) => (<Tab.Screen
              key={`table_${id}`}
              name={`Table_${id}`}
              component={Screen}
              initialParams={{ tableId: id }}
              options={{ tabBarLabel: `Table ${index + 1}` }}
            />))}
          </Tab.Navigator>
        ) : (
          <View style={styles.Empty}>
            <Text> Please log in and try again</Text>
          </View>
        )
      }
    </Story>
  )
})
