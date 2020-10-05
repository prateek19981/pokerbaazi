import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Image, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '@models'
import uniq from 'lodash/uniq'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { useKeepAwake } from 'expo-keep-awake'
import { styles } from './poker-table-main.styles'
import { PokerTableMainProps, TabsProps } from './poker-table-main.props'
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

import { PokerTableView } from './../poker-table-view/poker-table-view'

import { observer } from 'mobx-react-lite'
import { IconCard, LobbyReconnectingLoader } from '@components'
import { PokerModalSettings } from './../poker-modal-settings/poker-modal-settings'
import { PokerModalGameTableStats } from './../poker-modal-game-table-stats/poker-modal-game-table-stats'
import { PokerModalBuyIn } from './../poker-modal-buy-in/poker-modal-buy-in'
import { PokerModalOpponent } from './../poker-modal-opponent/poker-modal-opponent'
import { PokerModalTopup } from '../poker-modal-topup/poker-modal-topup'

const Tab = createMaterialTopTabNavigator()

const tableTabsButton = require('./assets/table-switch-no-glow.png')
const tableTabsButtonActive = require('./assets/table-switch-glow.png')

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {
  const { route } = props
  useKeepAwake()
  const { roomId, serverId, tournamentId, gameType, lobbyId, gameVariant } = route.params
  const store = useStores()
  const navigation = useNavigation()
  const _visible = store.isAppReady && !store.PokerTableMain.areAllTablesReady
  const _animationDuration = store.PokerTableMain.openTablesCount === 1 && !store.PokerTableMain.areAllTablesReady ? 0 : 200

  const [isConnected, setIsConnected] = useState(true)
  const [isCrossFadeAnim, triggerCrossFadeAnim] = useState<boolean>(true)
  const getTableName = id => `Table-${id}`
  const toggleDrawer = () => navigation.dispatch(DrawerActions.toggleDrawer())

  const handleOpenTable = route => {
    navigation.navigate(route.name)
  }

  const handleJoinSimilarTable = async () => {
    const tabsCount = store.PokerTableMain.openTablesCount
    if (tabsCount < 3) {
      store.PokerTableMain.addNewTable()
      requestAnimationFrame(() => {
        navigation.navigate(`Table-${tabsCount}`)
      })

      const similarTableData = await store.PokerTableMain.getTable(tabsCount - 1).getSimilarTable()
      if (similarTableData) {
        store.PokerTableMain.getTable(tabsCount).setInitialData(
          similarTableData.roomId,
          similarTableData.tournamentId,
          similarTableData.serverId,
          similarTableData.lobbyId,
          similarTableData.gameType,
        )
      } else {
        Alert.alert('No similar table found!')
      }
    }
  }

  const onActiveScreenChange = (activeScreens: number[]) => {
    store.PokerTableMain.OpenTables.forEach((table, index) => {
      table.setShouldQueueEvents(!activeScreens.includes(index))
    })
  }

  const [isFocused, setIsFocused] = useState<boolean>(false)

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      await store.PokerTableMain.openTable(roomId, tournamentId, serverId, lobbyId, gameType)
      // requestAnimationFrame(() => {
      //   store.PokerTableMain.openTablesCount > 1 &&
      //     navigation.navigate(`Table-${store.PokerTableMain.openTablesCount - 1}`)
      // })

      setIsFocused(true)
    })

    return () => {
      unsubscribe()
      store.PokerTableMain.activeTable && store.PokerTableMain.activeTable.setShouldQueueEvents(true)
      // store.PokerTableMain.resetGameTables()
    }
  }, [])

  return (
    <View style={styles.Container}>
      <StatusBar hidden={true} />

      <LobbyReconnectingLoader message={'Initializing game table...'} animationDuration={_animationDuration} visible={_visible}/>

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => toggleDrawer()}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.TableTopMenuButtonStat}
        onPress={() =>
          store.PokerModals.setShowGameStats({
            isVisible: true,
          })
        }
      >
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {isFocused && (
        <Tab.Navigator
          sceneContainerStyle={{ backgroundColor: colors.palette.black1A }}
          tabBar={props => (
            <PokerTableTabs
              {...props}
              handleOpenTable={handleOpenTable}
              handleJoinSimilarTable={handleJoinSimilarTable}
              onActiveScreenChange={onActiveScreenChange}
              gameVariant={gameVariant}
            />
          )}
        >
          {store.PokerTableMain.OpenTables.map((id, index) => {
            return (
              <Tab.Screen key={`table-${index}`} name={getTableName(index)}>
                {() => <PokerTableView tableTabIndex={index} isFocused={isFocused} />}
              </Tab.Screen>
            )
          })}
        </Tab.Navigator>
      )}

      <PokerModalBuyIn />

      <PokerModalOpponent />

      <PokerModalGameTableStats />

      <PokerModalSettings />

      <PokerModalTopup />
    </View>
  )
})

const PokerTableTabs: React.FunctionComponent<TabsProps> = observer(props => {
  const { state, navigation, position, handleOpenTable, handleJoinSimilarTable, onActiveScreenChange, gameVariant } = props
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

        const table =
          store.PokerTableMain.openTablesCount - 1 >= index && (store.PokerTableMain.getTable(index) || null)
        const tableCards = table && table.userCards.length > 0 && table.userCards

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

            {table.tableTabTimer && table.index !== state.index && (
              <View style={styles.UserTurnNotification}>
                <Text style={styles.Exclamation}>!</Text>
              </View>
            )}

            {tableCards && table.isPlaying ? (
              <View style={styles.TabCardsContainer}>
                {tableCards.map(item => (
                  <IconCard key={item} card={item} style={styles.TabCards} />
                ))}
                <Text style={styles.TabsButtonTitleWithCards}>{`${gameVariant}`}</Text>
              </View>
            ) : (
              <Text style={styles.PokerTableTabsButtonTitle}>{`${gameVariant}`}</Text>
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
