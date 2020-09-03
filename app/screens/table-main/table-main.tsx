import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Image, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '@models'
import { uniq } from 'lodash'
import { Edge } from 'react-native-safe-area-context'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { styles } from './table-main.styles'
import { colors, Icon } from '@theme'
import Reanimated, {
  abs,
  add,
  call,
  cond,
  divide,
  floor,
  lessThan,
  neq,
  round,
  set,
  sub,
  useCode,
} from 'react-native-reanimated'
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

interface TabsProps {
  state?: any
  navigation?: any
  position?: any
  handleOpenTable?: (route: any) => void
  handleJoinTable?: () => void
}
const table = 1

const TableTabs: React.FunctionComponent<TabsProps> = props => {
  const { state, navigation, position, handleOpenTable, handleJoinTable } = props
  const store = useStores()

  const updateTabStatus = useCallback(([value]) => {
    function limit(v) {
      v = Math.max(v, 0)
      v = Math.min(state.routes.length - 1, v)
      return v
    }

    let result = []

    if (value % 1 === 0.5) {
      const tableOne = Math.floor(value)
      const tableTwo = Math.ceil(value)
      result.push(limit(tableOne))
      result.push(limit(tableTwo))
      result = uniq(result)
    } else {
      result.push(limit(value))
    }

    console.log('Tab status changed: ', JSON.stringify(result))

    // TODO: Update storage flags here: which game table is activated
  }, [state])

  const precision = 0.001

  const main = useRef(new Reanimated.Value<number>(0)).current
  const newMin = useRef(new Reanimated.Value<number>(0)).current
  const newMax = useRef(new Reanimated.Value<number>(0)).current
  const newMid = useRef(new Reanimated.Value<number>(0)).current
  const oldMid = useRef(new Reanimated.Value<number>(0)).current

  useCode(() => {
    return [
      set(main, position),
      cond(lessThan(abs(sub(main, round(main))), precision), [
        set(newMid, round(main)),
      ], [
        set(newMin, floor(main)),
        set(newMax, add(newMin, 1)),
        set(newMid, add(newMin, divide(sub(newMax, newMin), 2))),
      ]),
      cond(neq(newMid, oldMid), call([newMid], updateTabStatus)),
      set(oldMid, newMid),
    ]
  }, [position])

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

    const [isConnected, setIsConnected] = useState(true)

    const [isCrossFadeAnim, triggerCrossFadeAnim] = useState<boolean>(true)
    const [showOpponentModal, setShowOpponentModal] = useState(null)
    const [showGameStats, setShowGameStats] = useState(false)
    const [showTopup, setShowTopup] = useState(null)
    const [showBuyIn, setShowBuyIn] = useState(null)

    const getTableName = id => `Table-${id}`

    let edges: Edge[] = ['top', 'right', 'left']
    if (Device.isIOS) edges = ['right', 'bottom', 'left']
    if (Device.isIphoneX) edges = ['top', 'right', 'bottom', 'left']

    const toggleDrawer = () => navigation.dispatch(DrawerActions.toggleDrawer())

    const handleOpenTable = route => {
      navigation.navigate(route.name)
    }

    const handleJoinTable = async () => {
      if (store.openTables.length < 3) {
        store.setTableLoading(true)
        requestAnimationFrame(() => {
          store.addTabsOnGameTable()
        })
        if (store.openTables.length > 1) {
          // navigation.navigate(`Table-${store.openTables[store.openTables.length - 1]}`)
        }
        await store.handleJoinSimilarTable()
      }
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
          await store.handleJoinTable(roomId, tournamentId, serverId, lobbyId)
          setFocus(true)
        })()
      })

      return () => {
        unsubscribe()
        store.resetGameTables()
      }
    }, [])

    // const renderTableTabs = props => {
    //   const { state, navigation, position } = props
    //
    //   return (
    //     <View style={styles.TableTabs}>
    //       {state.routes.map((route, index) => {
    //         const isFocused = state.index === index
    //         const range = state.routes.map((_, i) => i)
    //
    //         const opacity =
    //           range.length <= 1
    //             ? 1
    //             : Reanimated.interpolate(position, {
    //               inputRange: range,
    //               outputRange: range.map(i => (i === index ? 1 : 0)),
    //             })
    //
    //         return (
    //           <TouchableOpacity
    //             key={`tab-${index}`}
    //             activeOpacity={1}
    //             disabled={isFocused}
    //             onPress={() => handleOpenTable(route)}
    //             style={styles.TableTabsButton}
    //           >
    //             <Image resizeMode={'contain'} source={tableTabsButton} style={styles.TableTabsButtonImage} />
    //             <Reanimated.Image
    //               resizeMode={'contain'}
    //               source={tableTabsButtonActive}
    //               style={[styles.TableTabsButtonImage, { opacity }]}
    //             />
    //             <Text style={styles.TableTabsButtonTitle}>{`Table ${index + 1}`}</Text>
    //           </TouchableOpacity>
    //         )
    //       })}
    //
    //       {state.routes.length < 3 && (
    //         <TouchableOpacity style={styles.TableTabsButton} onPress={handleJoinTable}>
    //           <Image resizeMode={'contain'} source={tableTabsButton} style={styles.TableTabsButtonImage} />
    //           <Icon style={styles.TableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
    //           <Text style={styles.TableTabsButtonJoinTitle}>Join Similar</Text>
    //         </TouchableOpacity>
    //       )}
    //     </View>
    //   )
    // }

    return (
      <View style={styles.Container}>
        <StatusBar hidden={true} />

        <LobbyReconnectingLoader visible={store.isTableLoading} message={'Initializing...'}/>

        <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => toggleDrawer()}>
          <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => setShowGameStats(true)}>
          <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        {isFocus && (
          <Tab.Navigator tabBar={props => <TableTabs {...props} />}>
            {store.openTables.map((id, index) => {
              return (
                <Tab.Screen key={`table-${id}`} name={getTableName(id)}>
                  {() => (
                    <TableGame
                      index={index}
                      showHidePlayerDetails={showHidePlayerDetails}
                      showHideBuyIn={showHideBuyIn}
                      onTableReady={() => {
                      }}
                    />
                  )}
                </Tab.Screen>
              )
            })}
          </Tab.Navigator>
        )}

        <TableModalOpponent
          visible={showOpponentModal && showOpponentModal.isVisible}
          tableId={store.activeGameTableInfo.tableId}
          seatId={showOpponentModal && showOpponentModal.seatId}
          onCloseModal={showHidePlayerDetails}
          routeName={'CashGame'}
          opponent={showOpponentModal && showOpponentModal.isOpponent}
        />

        <TableModalTheme visible={themeSettingsVisible} onCloseModal={hideThemeSettings}/>

        <TableModalSettings visible={tableSettingsVisible} onCloseModal={hideTableSettings}/>

        <TableModalGameTableStats
          visible={showGameStats}
          onCloseModal={() => setShowGameStats(false)}
          tableId={store.activeGameTableInfo.tableId}
        />

        <TableModalTopup visible={topUpVisible} onCloseModal={hideTopUp} tableId={store.activeGameTableInfo.tableId}/>

        <TableModalTourneyRebuy
          visible={showBuyIn && showBuyIn.isVisible}
          onCloseModal={showHideBuyIn}
          tableId={store.activeGameTableInfo.tableId}
          seatId={showBuyIn && showBuyIn.seatId}
        />
      </View>
    )
  }),
)
