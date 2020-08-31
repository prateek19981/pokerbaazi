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
import {
  TableModalGameTableStats,
  TableModalOpponent,
  TableModalSettings,
  TableModalTheme,
  TableModalTopup,
  TableModalTourneyRebuy,
} from '..'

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
  const [showOpponentModal, setShowOpponentModal] = useState<{ tableId; seatId; isOpponent }>(null)
  const [showThemeSettings, setShowThemeSettings] = useState<boolean>(false)
  const [showTableSettings, setShowTableSettings] = useState<boolean>(false)
  const [showGameStats, setShowGameStats] = useState<{ tableId; isVisible }>(null)
  const [showTopup, setShowTopup] = useState<{ tableId; isVisible }>(null)
  const [showBuyIn, setShowBuyIn] = useState<{ tableId; isVisible }>(null)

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
  const showHidePlayerDetails = useRef((tableId = 0, seatId = -1, isOpponent = false) => {
    if (tableId && (seatId || seatId === 0) && seatId !== -1) {
      setShowOpponentModal({ tableId, seatId, isOpponent })
    } else {
      setShowOpponentModal(null)
    }
  }).current

  const showHideThemeSettings = useRef((show = false) => {
    setShowThemeSettings(show)
  }).current

  const showHideTableSettings = useRef((show = false) => {
    setShowTableSettings(show)
  }).current

  const showHideGameStats = useRef((tableId = 0, show = false) => {
    setShowGameStats({ tableId, isVisible: show })
  }).current

  const showHideTopup = useRef((tableId = 0, show = false) => {
    setShowTopup({ tableId, isVisible: show })
  }).current

  const showHideBuyIn = useRef((tableId = 0, show = false) => {
    setShowBuyIn({ tableId, isVisible: show })
  }).current

  const iPhoneAdges = Device.isIphoneX ? ['top', 'right', 'bottom', 'left'] : ['right', 'bottom', 'left']
  return (
    <>
      <StatusBar hidden={true} />
      <SafeAreaView style={styles.Container} edges={Device.isIOS ? iPhoneAdges : ['top', 'right', 'left']}>
        <Tab.Navigator tabBar={props => <TabBar {...props} onCreateTable={onCreateSimilarTable} />}>
          {tableIdNavigator.map((tableId, index) => (
            <Tab.Screen
              key={`table-${index}`}
              name={getTableName(index)}
              initialParams={{
                index,
                roomId,
                serverId,
                tournamentId,
                gameType,
                lobbyId,
                callbacks: {
                  showHidePlayerDetails,
                  showHideThemeSettings,
                  showHideTableSettings,
                  showHideGameStats,
                  showHideTopup,
                  showHideBuyIn,
                },
              }}
              component={GameTable}
            />
          ))}
        </Tab.Navigator>
        <Honors progressPercents={75} />
        <TableModalOpponent
          visible={!!showOpponentModal}
          tableId={showOpponentModal && showOpponentModal.tableId}
          seatId={showOpponentModal && showOpponentModal.seatId}
          onCloseModal={showHidePlayerDetails}
          routeName={'CashGame'}
          opponent={showOpponentModal && showOpponentModal.isOpponent}
        />
        <TableModalTheme visible={showThemeSettings} onCloseModal={showHideThemeSettings} />
        <TableModalSettings visible={showTableSettings} onCloseModal={showHideTableSettings} />
        <TableModalGameTableStats
          visible={showGameStats && showGameStats.isVisible}
          onCloseModal={showHideGameStats}
          tableId={showGameStats && showGameStats.tableId}
        />
        <TableModalTopup
          visible={showTopup && showTopup.isVisible}
          onCloseModal={showHideTopup}
          tableId={showTopup && showTopup.tableId}
        />

        <TableModalTourneyRebuy
          visible={showBuyIn && showBuyIn.isVisible}
          onCloseModal={showHideBuyIn}
          tableId={showBuyIn && showBuyIn.tableId}
        />
      </SafeAreaView>
    </>
  )
}
