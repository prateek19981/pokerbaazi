import React, { useEffect, useRef, useState } from 'react'
import { Alert, StatusBar, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device, hash } from '@utils'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import last from 'lodash/last'
import { LobbyReconnectingLoader } from '@components'
import { styles } from './table-main.styles'
import { TabBar, GameTable } from './components'
import Honors from './components/honors/honors'
import NetInfo from '@react-native-community/netinfo'

const Tab = createMaterialTopTabNavigator()

export interface TableMainProps {
  route: {
    params: {
      roomId: number
      serverId: number
      tournamentId: number
      gameType: number
      lobbyId: number
    }
  }
}

const getTableName = id => `Table-${id}`

export const TableMain: React.FunctionComponent<TableMainProps> = ({ route }) => {
  const { roomId, serverId, tournamentId, gameType, lobbyId } = route.params

  const store = useStores()
  const navigation = useNavigation()

  const [tablesIds, setTablesIds] = useState([])
  const [isInternetConnection, setInternetConnection] = useState(true)
  const [tableIdNavigator, setTableIdNavigator] = useState([1])

  const self = useRef({
    timer: null,
    tablesIds: [],
  }).current

  self.tablesIds = tablesIds

  const joinSimilarDisabled = !store.isLoggedIn || tableIdNavigator.length >= 3
  const leaveTableDisabled = !store.isLoggedIn || tableIdNavigator.length <= 1

  useEffect(() => {
    if (tableIdNavigator.length > 1) navigation.navigate(`Table-${tableIdNavigator.length - 1}`)
  }, [tableIdNavigator])

  useEffect(() => {
    NetInfo.addEventListener(networkInfo => {
      setInternetConnection(networkInfo.isConnected && networkInfo.isInternetReachable)
    })

    return () => {
      // store.resetGameTables()
    }
  }, [])

  const leaveTable = index => {
    try {
      if (!leaveTableDisabled) {
        setTableIdNavigator(table => table.filter((ele, idx) => idx !== index))
      }
    } catch (error) {
      console.error('Error from leaveTable: ', error)
    }
  }

  const onCreateSimilarTable = () => {
    setTableIdNavigator(prv => [...prv, prv[prv.length - 1] * 2])
  }

  const iPhoneAdges = Device.isIphoneX ? ['top', 'right', 'bottom', 'left'] : ['right', 'bottom', 'left']

  return (
    <>
      <StatusBar hidden={true} />
      <SafeAreaView
        style={styles.Container}
        edges={Device.isIOS ? iPhoneAdges : ['top', 'right', 'left']}
      >
        <Tab.Navigator tabBar={props => <TabBar {...props} onCreateTable={onCreateSimilarTable} />}>
          {tableIdNavigator.map((tableId, index) => (
            <Tab.Screen
              key={`table-${index}`}
              name={getTableName(index)}
              initialParams={{ index, roomId, serverId, tournamentId, gameType, lobbyId }}
              component={GameTable}
            />
          ))}
        </Tab.Navigator>

        <Honors progressPercents={75} />
        {!isInternetConnection && <LobbyReconnectingLoader />}
      </SafeAreaView>
    </>
  )
}
