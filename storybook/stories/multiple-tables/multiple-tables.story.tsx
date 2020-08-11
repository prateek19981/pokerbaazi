import React, { useEffect, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Text, View } from 'react-native'
import { Story, UseCase } from '../../views'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '../../../app/models'
import { MultipleTables } from './multiple-tables'
import { MultipleTabBar } from './multiple-tab-bar'
import TableContext from './context'
import { styles } from './multiple-tables.styles'

declare const module

const Tab = createMaterialTopTabNavigator()

storiesOf('Poker Story', module).add('Game Table Story', () => {
  const [tableId, setTableId] = useState<Array<number>>([])
  const store = useStores()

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
    }
    return null
  }

  const leaveTable = id => {
    if (tableId.length > 1) {
      setTableId(table => table.filter((ele) => ele !== id))
      store.removeGameTableConnection(id)
    } else console.log('Cannot leave table')
  }

  return (
    <Story>
      <UseCase text="Game Table">
        <TableContext.Provider value={leaveTable}>
          {
            (store.isLoggedIn && tableId.length) ? (
              <Tab.Navigator tabBar={props => <MultipleTabBar navigation={props.navigation} state={props.state} tableId={tableId} joinSimilar={joinSimilar} />}>
                {tableId.map((tableId) => {
                  return (
                    <Tab.Screen
                      key={`table_${tableId}`}
                      name={`Table_${tableId}`}
                      component={MultipleTables}
                      initialParams={{ tableId }}
                    />
                  )
                })}
              </Tab.Navigator>
            ) : (
              <View style={styles.Empty}>
                <Text> Please log in and try again</Text>
              </View>
            )
          }
        </TableContext.Provider>
      </UseCase>
    </Story>
  )
})
