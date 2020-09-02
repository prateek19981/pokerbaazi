import React, { memo, useCallback, useEffect, useRef, useState, useMemo } from 'react'
import { Alert, Image, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '@models'
import { Edge } from 'react-native-safe-area-context'
import { DrawerActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { styles } from './table-main.styles'
import { colors, Icon } from '@theme'
import Reanimated from 'react-native-reanimated'
import { LobbyReconnectingLoader } from '@components'
import { Device } from '@utils'

import { TableGame } from './../table-game/table-game'
import { TableModalGameTableStats } from './../table-modal-game-table-stats/table-modal-game-table-stats'
import { TableModalOpponent } from './../table-modal-opponent/table-modal-opponent'
import { TableModalSettings } from './../table-modal-settings/table-modal-settings'
import { TableModalTheme } from './../table-modal-theme/table-modal-theme'
import { TableModalTopup } from './../table-modal-topup/table-modal-topup'
import { TableModalTourneyRebuy } from './../table-modal-tourney-rebuy/table-modal-tourney-rebuy'

import { observer } from 'mobx-react-lite'

const Tab = createMaterialTopTabNavigator()

const tableTabsButton = require('./assets/table-switch-no-glow.png')
const tableTabsButtonActive = require('./assets/table-switch-glow.png')

export interface TableMainProps {
  route?: {
    params?: {
      roomId?: number
      serverId?: number
      tournamentId?: number
      gameType?: number
      lobbyId?: number
    }
  }
  themeSettingsVisible: boolean
  tableSettingsVisible: boolean
  topUpVisible: boolean
  hideThemeSettings: () => void
  hideTableSettings: () => void
  hideTopUp: () => void
}

export const TableMain: React.FunctionComponent<TableMainProps> = memo(
  observer(props => {
    const {
      route,
      themeSettingsVisible,
      tableSettingsVisible,
      topUpVisible,
      hideThemeSettings,
      hideTableSettings,
      hideTopUp,
    } = props

    const { roomId, serverId, tournamentId, gameType, lobbyId } = route.params
    const store = useStores()
    const navigation = useNavigation()

    const [openTables, setOpenTables] = useState([1])
    const [isConnected, setIsConnected] = useState(true)
    const [tableId, setTableId] = useState([])
    const [loading, setLoading] = useState(true)

    const [isCrossFadeAnim, triggerCrossFadeAnim] = useState<boolean>(true)
    const [showOpponentModal, setShowOpponentModal] = useState(null)
    const [showGameStats, setShowGameStats] = useState(false)
    const [showTopup, setShowTopup] = useState(null)
    const [showBuyIn, setShowBuyIn] = useState(null)

    const getTableName = id => `Table-${id}`

    let edges: Edge[] = ['top', 'right', 'left']
    if (Device.isIOS) edges = ['right', 'bottom', 'left']
    if (Device.isIphoneX) edges = ['top', 'right', 'bottom', 'left']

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
        requestAnimationFrame(() => {
          setOpenTables(tables => [...tables, tables[tables.length - 1] + 1])
        })
        await joinSimilarTableHandler()
      }
    }

    const toggleDrawer = () => navigation.dispatch(DrawerActions.toggleDrawer())

    // useEffect(() => {
    //   requestAnimationFrame(() => {
    //     (async () => await joinTableHandler())()
    //   })
    //   return () => {
    //     store.resetGameTables()
    //   }
    // }, [])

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

    const showHideBuyIn = useCallback((seatId = -1, isVisible = false) => {
      setShowBuyIn({ seatId, isVisible })
    }, [])

    const [isFocus, setFocus] = useState<boolean>(false)
    useEffect(() => {
      const unsubscribe = navigation.addListener('focus', () => {
        (async () => {
          await joinTableHandler()
          setFocus(true)
        })()
      })

      return () => {
        unsubscribe()
        store.resetGameTables()
      }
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

        <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => setShowGameStats(true)}>
          <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>

        {isFocus && (
          <Tab.Navigator tabBar={renderTableTabs}>
            {openTables.map((id, index) => (
              <Tab.Screen key={`table-${index}`} name={getTableName(index)} initialParams={{ index }}>
                {() => (
                  <TableGame
                    tableId={tableId[index]}
                    index={index}
                    showHidePlayerDetails={showHidePlayerDetails}
                    showHideBuyIn={showHideBuyIn}
                  />
                )}
              </Tab.Screen>
            ))}
          </Tab.Navigator>
        )}

        <TableModalOpponent
          visible={showOpponentModal && showOpponentModal.isVisible}
          tableId={store.activeGameTableId}
          seatId={showOpponentModal && showOpponentModal.seatId}
          onCloseModal={showHidePlayerDetails}
          routeName={'CashGame'}
          opponent={showOpponentModal && showOpponentModal.isOpponent}
        />

        <TableModalTheme
          visible={themeSettingsVisible}
          onCloseModal={hideThemeSettings}
        />

        <TableModalSettings
          visible={tableSettingsVisible}
          onCloseModal={hideTableSettings}
        />

        <TableModalGameTableStats
          visible={showGameStats}
          onCloseModal={() => setShowGameStats(false)}
          tableId={store.activeGameTableId}
        />

        <TableModalTopup
          visible={topUpVisible}
          onCloseModal={hideTopUp}
          tableId={store.activeGameTableId}
        />

        <TableModalTourneyRebuy
          visible={showBuyIn && showBuyIn.isVisible}
          onCloseModal={showHideBuyIn}
          tableId={store.activeGameTableId}
          seatId={showBuyIn && showBuyIn.seatId}
        />

      </View>
    )
  }),
)
