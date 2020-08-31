import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Image, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '@models'
import { Edge } from 'react-native-safe-area-context'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { styles } from './table-main.styles'
import { colors, Icon } from '@theme'
import { GameTable } from './components/game-table/game-table'
import Reanimated from 'react-native-reanimated'
import { LobbyReconnectingLoader } from '@components'
import { Device } from '@utils'

import {
  TableModalGameTableStats,
  TableModalOpponent,
  TableModalSettings,
  TableModalTheme,
  TableModalTopup,
  TableModalTourneyRebuy,
} from '../'

import { observer } from 'mobx-react-lite'

const Tab = createMaterialTopTabNavigator()

const tableTabsButton = require('./assets/table-switch-no-glow.png')
const tableTabsButtonActive = require('./assets/table-switch-glow.png')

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

export const TableMain: React.FunctionComponent<TableMainProps> = memo(
  observer(({ route }) => {
    const { roomId, serverId, tournamentId, gameType, lobbyId } = route.params

    const store = useStores()
    const navigation = useNavigation()

    const [openTables, setOpenTables] = useState([1])
    const [isConnected, setIsConnected] = useState(true)
    const [tableId, setTableId] = useState([])
    const [loading, setLoading] = useState(false)

    const [isCrossFadeAnim, triggerCrossFadeAnim] = useState<boolean>(true)
    const [showOpponentModal, setShowOpponentModal] = useState(null)
    const [showThemeSettings, setShowThemeSettings] = useState(null)
    const [showTableSettings, setShowTableSettings] = useState(null)
    const [showGameStats, setShowGameStats] = useState(null)
    const [showTopup, setShowTopup] = useState(null)
    const [showBuyIn, setShowBuyIn] = useState(null)

    const getTableName = id => `Table-${id}`

    let edges: Edge[] = ['top', 'right', 'left']
    if (Device.isIOS) edges = ['right', 'bottom', 'left']
    if (Device.isIphoneX) edges = ['top', 'right', 'bottom', 'left']

    // console.log('edges: ', edges)

    const canJoinTable = store.isLoggedIn && openTables.length < 3
    const canLeaveTable = store.isLoggedIn && openTables.length >= 0

    useEffect(() => {
      if (openTables.length > 1) navigation.navigate(`Table-${openTables.length - 1}`)
    }, [openTables])

    const joinTableHandler = async () => {
      try {
        const tableConnectionId = store.getTableConnectorId(roomId, tournamentId, serverId, lobbyId)
        setTableId(prv => [...prv, tableConnectionId])

        await store.initializeGameTable(tableConnectionId, roomId, tournamentId, serverId, lobbyId)
        setLoading(false)
      } catch (error) {
        setLoading(false)
        console.error('Error at joinPlayerHandler: ', error)
      }
    }

    const joinSimilarTableHandler = async () => {
      const table = Array.from(store.GameTables)[store.GameTables.size - 1][1]
      const similarTableId = await table.getSimilarTable()

      if (similarTableId) {
        setTableId(prv => [...prv, similarTableId])
        setLoading(false)
      } else {
        setLoading(false)
        Alert.alert("Didn't find a similar table")
      }
    }

    const handleJoinTable = async () => {
      if (canJoinTable) {
        setLoading(true)
        setOpenTables(tables => [...tables, tables[tables.length - 1] + 1])
        await joinSimilarTableHandler()
      }
    }

    const toggleDrawer = () => navigation.dispatch(DrawerActions.toggleDrawer())

    useEffect(() => {
      (async () => await joinTableHandler())()

      return () => {
        store.resetGameTables()
      }
    }, [])

    const handleLeaveTable = index => {
      if (canLeaveTable) {
        setOpenTables(tables => tables.filter((ele, idx) => idx !== index))
        const tableHash = Array.from(store.GameTables)[index][0]
        store.removeGameTableConnection(tableHash)
      }
    }

    const handleOpenTable = route => {
      navigation.navigate(route.name)
    }

    const showHidePlayerDetails = useRef((tableId = 0, seatId = -1, isOpponent = false) => {
      if (tableId && (seatId || seatId === 0) && seatId !== -1) {
        setShowOpponentModal({ tableId, seatId, isOpponent, isVisible: true })
      } else {
        setShowOpponentModal(null)
      }
    }).current

    const showHideThemeSettings = useRef((isVisible = false) => {
      setShowThemeSettings(isVisible === true)
    }).current

    const showHideTableSettings = useRef((isVisible = false) => {
      setShowTableSettings(isVisible === true)
    }).current

    const showHideGameStats = useCallback((tableId = '', isVisible = false) => {
      setShowGameStats({ tableId, isVisible })
    }, [])

    const showHideTopup = useCallback((tableId = '', isVisible = false) => {
      setShowTopup({ tableId, isVisible })
    }, [])

    const showHideBuyIn = useCallback((tableId = '', seatId = -1, isVisible = false) => {
      setShowBuyIn({ tableId, seatId, isVisible })
    }, [])

    const renderTableTabs = props => {
      const { state, navigation, position } = props

      return (
        <View style={styles.TableTabs}>
          {state.routes.map((route, index) => {
            const isFocused = state.index === index
            const range = state.routes.map((_, i) => i)

            const opacity =
              range.length <= 1
                ? 1
                : Reanimated.interpolate(position, {
                  inputRange: range,
                  outputRange: range.map(i => (i === index ? 1 : 0)),
                })

            return (
              <TouchableOpacity
                key={`tab-${index}`}
                activeOpacity={1}
                disabled={isFocused}
                onPress={() => handleOpenTable(route)}
                style={styles.TableTabsButton}
              >
                <Image resizeMode={'contain'} source={tableTabsButton} style={styles.TableTabsButtonImage} />
                <Reanimated.Image
                  resizeMode={'contain'}
                  source={tableTabsButtonActive}
                  style={[styles.TableTabsButtonImage, { opacity }]}
                />
                <Text style={styles.TableTabsButtonTitle}>{`Table ${index + 1}`}</Text>
              </TouchableOpacity>
            )
          })}

          {state.routes.length < 3 && (
            <TouchableOpacity style={styles.TableTabsButton} onPress={handleJoinTable}>
              <Image resizeMode={'contain'} source={tableTabsButton} style={styles.TableTabsButtonImage} />
              <Icon style={styles.TableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
              <Text style={styles.TableTabsButtonJoinTitle}>Join Similar</Text>
            </TouchableOpacity>
          )}
        </View>
      )
    }

    return (
      <View style={styles.Container}>
        <StatusBar hidden={true} />
        <LobbyReconnectingLoader visible={loading} message={'Initializing...'} />
        <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => toggleDrawer()}>
          <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => {}}>
          <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>
        <Tab.Navigator tabBar={renderTableTabs}>
          {openTables.map((id, index) => (
            <Tab.Screen key={`table-${index}`} name={getTableName(index)} initialParams={{ index }}>
              {() => (
                <GameTable
                  tableId={tableId[index]}
                  index={index}
                  showHidePlayerDetails={showHidePlayerDetails}
                  showHideThemeSettings={showHideThemeSettings}
                  showHideTableSettings={showHideTableSettings}
                  showHideGameStats={showHideGameStats}
                  showHideTopup={showHideTopup}
                  showHideBuyIn={showHideBuyIn}
                />
              )}
            </Tab.Screen>
          ))}
        </Tab.Navigator>
        <TableModalOpponent
          visible={showOpponentModal && showOpponentModal.isVisible}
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
          seatId={showBuyIn && showBuyIn.seatId}
        />
      </View>
    )
  }),
)
