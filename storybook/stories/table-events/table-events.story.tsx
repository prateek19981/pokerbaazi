import React, { useEffect, useLayoutEffect, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Alert, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '../../../app/models'
import { Screen } from './screen'
import Plus from './assets/plus.svg'
import Minus from './assets/minus.svg'
import { styles } from './table-events.styles'

declare const module

const Tab = createMaterialTopTabNavigator()

storiesOf('Poker Story', module).add('Table Events', () => {
  const [tableId, setTableId] = useState<Array<number>>([])
  const store = useStores()
  const navigation = useNavigation()

  useEffect(() => {
    (async () => {
      try {
        if (store.isLoggedIn) {
          const tableId = await store.createGameTableConnection(100406, 1, 1, 1)
          await store.CashGameStore.groups.fetch()
          setTableId(table => table.concat([tableId]))
        }
      } catch (error) {
        console.log(error)
      }
    })()
  }, [])

  const joinSimilarDisabled = !store.isLoggedIn || tableId.length >= 3
  const joinSimilar = async () => {
    try {
      if (!joinSimilarDisabled) {
        const currentTableId = tableId[tableId.length - 1] + ''
        const table = await store.GameTables.get(currentTableId)
        const tableID = await table.getSimilarTable()
        if (tableID) {
          setTableId(table => [...table, tableID])
          navigation.navigate(`Table_${tableID}`)
        } else {
          Alert.alert("Didn't find a similar table")
        }
      }
    } catch (error) {
      console.log(error)
    }
  }

  const leaveTableDisabled = !store.isLoggedIn || tableId.length <= 1
  const leaveTable = () => {
    const id = tableId[tableId.length - 1]
    try {
      if (!leaveTableDisabled) {
        setTableId(table => table.filter(ele => ele !== id))
        store.removeGameTableConnection(id)
      }
    } catch (error) {
      console.log(error)
    }
  }

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.HeaderRight}>
          <TouchableOpacity
            onPress={joinSimilar}
            disabled={joinSimilarDisabled}
            style={joinSimilarDisabled && styles.Disabled}
          >
            <Plus fill={'white'} />
          </TouchableOpacity>
          <TouchableOpacity
            disabled={leaveTableDisabled}
            style={leaveTableDisabled && styles.Disabled}
            onPress={leaveTable}
          >
            <Minus fill={'white'} />
          </TouchableOpacity>
        </View>
      ),
    })
  })

  return store.isLoggedIn && tableId.length ? (
    <Tab.Navigator>
      {tableId.map((id, index) => (
        <Tab.Screen
          key={`table_${id}_${index}`}
          name={`Table_${id}`}
          component={Screen}
          initialParams={{ tableId: id }}
          options={{ tabBarLabel: `Table ${index + 1}` }}
        />
      ))}
    </Tab.Navigator>
  ) : (
    <View style={styles.Empty}>
      <Text>Please log in and try again</Text>
    </View>
  )
})
