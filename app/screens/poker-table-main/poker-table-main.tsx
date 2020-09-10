import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Image, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '@models'
import uniq from 'lodash/uniq'
import { Edge } from 'react-native-safe-area-context'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { styles } from './poker-table-main.styles'
import { PokerTableMainProps, TabsProps } from './poker-table-main.props'
import { colors, Icon } from '@theme'
import { Device } from '@utils'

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

import { PokerTableView } from './../poker-table-view/poker-table-view'

import { observer } from 'mobx-react-lite'
import { IconCard, LobbyReconnectingLoader } from '@components'

// import { LobbyReconnectingLoader } from '@components'
// import { PokerModalGameTableStats } from './../poker-modal-game-table-stats/poker-modal-game-table-stats'
// import { PokerModalOpponent } from './../poker-modal-opponent/poker-modal-opponent'
import { PokerModalSettings } from './../poker-modal-settings/poker-modal-settings'
// import { PokerModalTheme } from './../poker-modal-theme/poker-modal-theme'
// import { PokerModalTopup } from './../poker-modal-topup/poker-modal-topup'
// import { PokerModalTourneyRebuy } from './../poker-modal-tourney-rebuy/poker-modal-tourney-rebuy'

const Tab = createMaterialTopTabNavigator()

const tableTabsButton = require('./assets/table-switch-no-glow.png')
const tableTabsButtonActive = require('./assets/table-switch-glow.png')

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {
  const { route } = props

  const { roomId, serverId, tournamentId, gameType, lobbyId } = route.params
  const store = useStores()
  const navigation = useNavigation()

  const [isConnected, setIsConnected] = useState(true)

  const [isCrossFadeAnim, triggerCrossFadeAnim] = useState<boolean>(true)
  const [showOpponentModal, setShowOpponentModal] = useState(null)
  const [showGameStats, setShowGameStats] = useState(false)
  const [showTopup, setShowTopup] = useState(null)
  const [showBuyIn, setShowBuyIn] = useState(null)
  const blockerVisibleDuration = useRef(0)

  const getTableName = id => `Table-${id}`

  let edges: Edge[] = ['top', 'right', 'left']
  if (Device.isIOS) edges = ['right', 'bottom', 'left']
  if (Device.isIphoneX) edges = ['top', 'right', 'bottom', 'left']

  const toggleDrawer = () => navigation.dispatch(DrawerActions.toggleDrawer())

  const handleOpenTable = route => {
    navigation.navigate(route.name)
  }

  useEffect(() => {
    if (store.PokerTableMain.openTablesLength === 1 && !store.PokerTableMain.areAllTablesReady) {
      blockerVisibleDuration.current = 0
    } else blockerVisibleDuration.current = 200
  }, [store.PokerTableMain.areAllTablesReady]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleJoinSimilarTable = async () => {
    if (store.PokerTableMain.openTablesLength < 3) {
      // store.PokerTableMain.setTableLoading(true)
      store.PokerTableMain.addTabsOnGameTable()
      requestAnimationFrame(() => {
        if (store.PokerTableMain.openTablesLength > 1 && store.PokerTableMain.openTablesLength <= 3) {
          navigation.navigate(`Table-${store.PokerTableMain.openTablesLength - 1}`)
        }
      })

      const OpenTableIndex = store.PokerTableMain.openTablesLength - 1

      const similarTableData = await store.PokerTableMain.getOpenTable(OpenTableIndex - 1).getSimilarTable()
      if (similarTableData) {
        await store.PokerTableMain.getOpenTable(OpenTableIndex).createGameTableConnection(
          similarTableData.roomId,
          similarTableData.tournamentId,
          similarTableData.serverId,
          similarTableData.lobbyId,
          similarTableData.gameType,
          similarTableData.index,
        )
      } else {
        Alert.alert('No similar table found!')
      }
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

  const onActiveScreenChange = (activeScreens: number[]) => {
    store.PokerTableMain.OpenTables.forEach((table, index) => {
      table.setShouldQueueEvents(!activeScreens.includes(index))
    })
  }

  const [isFocused, setIsFocused] = useState<boolean>(false)

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      return (async () => {
        await store.PokerTableMain.checkTableConnection()
        if (store.PokerTableMain.openTablesLength < 3) {
          await store.PokerTableMain.addTabsOnGameTable()
          const tableIndex = store.PokerTableMain.openTablesLength ? store.PokerTableMain.openTablesLength - 1 : 0
          await store.PokerTableMain.getOpenTable(tableIndex).createGameTableConnection(
            roomId,
            tournamentId,
            serverId,
            lobbyId,
            gameType,
            tableIndex,
          )
        }
        // tableIndex && navigation.navigate(`Table-${store.PokerTableMain.openTablesLength - 1}`)
        setIsFocused(true)
      })()
    })

    return () => {
      unsubscribe()
      store.PokerTableMain.activeTable && store.PokerTableMain.activeTable.setShouldQueueEvents(true)
      // store.PokerTableMain.resetGameTables()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <View style={styles.Container}>
      <StatusBar hidden={true} />

      <LobbyReconnectingLoader
        visible={!store.PokerTableMain.areAllTablesReady}
        animationDuration={blockerVisibleDuration.current}
        message={'Initializing game table...'}
      />

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => toggleDrawer()}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.TableTopMenuButtonStat}
        onPress={() =>
          store.PokerModals.setShowGameStats({
            // tableId: store.PokerTableMain.activeGameTableInfo.tableId,
            isVisible: true,
          })
        }
      >
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {isFocused && (
        <Tab.Navigator
          // timingConfig={{ duration: 1500 }}
          tabBar={props => (
            <PokerTableTabs
              {...props}
              handleOpenTable={handleOpenTable}
              handleJoinSimilarTable={handleJoinSimilarTable}
              onActiveScreenChange={onActiveScreenChange}
            />
          )}
        >
          {store.PokerTableMain.OpenTables.map((id, index) => {
            return (
              <Tab.Screen key={`table-${index}`} name={getTableName(index)}>
                {() => <PokerTableView tableTabIndex={index} />}
              </Tab.Screen>
            )
          })}
        </Tab.Navigator>
      )}

      <PokerModalSettings />
    </View>
  )
})

const PokerTableTabs: React.FunctionComponent<TabsProps> = observer(props => {
  const { state, navigation, position, handleOpenTable, handleJoinSimilarTable, onActiveScreenChange } = props
  const store = useStores()
  const screensCount = useRef(0)
  const updateTabStatus = useCallback(
    ([value]) => {
      function limit(v) {
        v = Math.max(v, 0)
        v = Math.min(screensCount.current - 1, v)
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

      // console.log('Tab status changed: ', JSON.stringify(result))
      onActiveScreenChange && onActiveScreenChange(result)
    },
    [onActiveScreenChange],
  )

  useEffect(() => {
    screensCount.current = state.routes.length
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
      cond(
        lessThan(abs(sub(main, round(main))), precision),
        [set(newMid, round(main))],
        [
          set(newMin, floor(main)),
          set(newMax, add(newMin, 1)),
          set(newMid, add(newMin, divide(sub(newMax, newMin), 2))),
        ],
      ),
      cond(neq(newMid, oldMid), call([newMid], updateTabStatus)),
      set(oldMid, newMid),
    ]
  }, [position])

  const table =
    store.PokerTableMain.openTablesLength - 1 >= state.index && (store.PokerTableMain.getOpenTable(state.index) || null)
  const tableCards = table && table.userCards.length > 0 && table.userCards

  return (
    <View style={styles.PokerTableTabs}>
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
            style={styles.PokerTableTabsButton}
          >
            <Image
              style={styles.PokerTableTabsButtonImage}
              source={tableTabsButton}
              fadeDuration={0}
              resizeMode={'contain'}
            />

            <Reanimated.Image
              style={[styles.PokerTableTabsButtonImage, { opacity }]}
              source={tableTabsButtonActive}
              fadeDuration={0}
              resizeMode={'contain'}
            />

            {table.isUserTurn && (
              <View style={styles.UserTurnNotification}>
                <Text style={styles.Exclamation}>!</Text>
              </View>
            )}

            {tableCards && table.isPlaying ? (
              <View style={styles.TabCardsContainer}>
                {tableCards.map(item => (
                  <IconCard key={item} card={item} style={styles.TabCards} />
                ))}
              </View>
            ) : (
              <Text style={styles.PokerTableTabsButtonTitle}>{`Table ${index + 1}`}</Text>
            )}
          </TouchableOpacity>
        )
      })}

      {state.routes.length < 3 && (
        <TouchableOpacity style={styles.PokerTableTabsButton} onPress={handleJoinSimilarTable}>
          <Image resizeMode={'contain'} source={tableTabsButton} style={styles.PokerTableTabsButtonImage} />
          <Icon style={styles.PokerTableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
          <Text style={styles.PokerTableTabsButtonJoinTitle}>Join Similar</Text>
        </TouchableOpacity>
      )}
    </View>
  )
})
