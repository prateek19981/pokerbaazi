import React, { useEffect, useRef, useState } from 'react'
import { Alert, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device, hash } from '@utils'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import last from 'lodash/last'

import { styles } from './table-main.styles'
import { TabBar, Table } from './components'
import ProgressCircle from './components/progress-circle/progress-circle'
const Tab = createMaterialTopTabNavigator()

const getTableName = (id) => `Table-${id}`

export interface TableMainProps {
  route: {
    params: {
      roomId: number
      serverId: number
      tournamentId: number
      gameType: number
    }
  }
}

export const TableMain: React.FunctionComponent<TableMainProps> = ({ route }) => {
  const { roomId, serverId, tournamentId, gameType } = route.params

  const store = useStores()
  const navigation = useNavigation()

  const [tablesIds, setTablesIds] = useState([])

  const self = useRef({
    timer: null,
    tablesIds: [],
  }).current

  self.tablesIds = tablesIds

  useEffect(() => {
    (async () => {
      try {
        const tableId = await store.createGameTableConnection(roomId, tournamentId, serverId, gameType)
        setTablesIds([String(tableId)])
      } catch (error) {
        console.error('Error at createGameTableConnection: ', error)
      }
    })()
    return () => {
      if (self.timer) {
        clearTimeout(self.timer)
      }

      self.tablesIds.map(tablesId => {
        const table = store.GameTables.get(tablesId)

        store.removeGameTableConnection(
          hash(`table-${table.roomId}-${table.tournamentId}-${table.serverId}-${table.gameType}`),
        )
      })
    }
  }, [])

  const onCreateSimilarTable = async () => {
    const joinSimilarDisabled = tablesIds.length >= 3

    try {
      if (!joinSimilarDisabled) {
        const currentTableId = String(last(tablesIds))

        const table = store.GameTables.get(currentTableId)
        const similarTableId = await table.getSimilarTable()

        if (similarTableId) {
          setTablesIds(prev => [...prev, String(similarTableId)])
          self.timer = setTimeout(() => {
            navigation.navigate(getTableName(similarTableId))
          }, 200)
        } else {
          Alert.alert('Didn\'t find a similar table')
        }
      }
    } catch (error) {
      console.warn(error)
    }
  }

  return (
    <>
      <StatusBar hidden={true} animated={true}/>
      <SafeAreaView
        style={styles.Container}
        edges={Device.isIOS ? ['top', 'right', 'bottom', 'left'] : ['top', 'right', 'left']}
      >
        {!!tablesIds.length && (
          <Tab.Navigator tabBar={props => <TabBar {...props} onCreateTable={onCreateSimilarTable}/>}>
            {tablesIds.map((tableId, index) => (
              <Tab.Screen
                key={`table-${index}`}
                name={getTableName(tableId)}
                initialParams={{ tableId }}
                component={Table}
              />
            ))}
          </Tab.Navigator>
        )}
        <ProgressCircle progressPercents={75} />
      </SafeAreaView>
    </>
  )
}
