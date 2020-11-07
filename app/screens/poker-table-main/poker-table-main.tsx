import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, StatusBar, TouchableOpacity, View, Text } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import * as KeepAwake from 'expo-keep-awake'
import { styles } from './poker-table-main.styles'
import { PokerTableMainProps } from './poker-table-main.props'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

import { PokerModalMenu } from '../poker-modal-menu/poker-modal-menu'
import { PokerModalSettings } from '../poker-modal-settings/poker-modal-settings'
import { PokerModalTheme } from '../poker-modal-theme/poker-modal-theme'
import { PokerModalGameTableStats } from '../poker-modal-game-table-stats/poker-modal-game-table-stats'
import { PokerModalChat } from '../poker-modal-chat/poker-modal-chat'
import { PokerModalBuyIn } from '../poker-modal-buy-in/poker-modal-buy-in'
import { PokerModalTopup } from '../poker-modal-topup/poker-modal-topup'
import { PokerModalHandHistory } from '../poker-modal-hand-history/poker-modal-hand-history'
import { PokerModalPlayerDetails } from '../poker-modal-player-details/poker-modal-player-details'
import { PokerModalMiniTourney } from '../poker-modal-mini-tourney/poker-modal-mini-tourney'

import { GameBlocker } from '@components'
import { PokerTableView } from '../poker-table-view/poker-table-view'
import { PokerTableTabs } from './poker-table-tabs'

import { trace, intercept, autorun, reaction, isObservable } from 'mobx'
import { onPatch } from 'mobx-state-tree'

const Tab = createMaterialTopTabNavigator()

const BLOCKER_FADE_DURATION = 200

const TABLE_INIT_MESSAGE = 'Initializing game table...'

// FIXME: Following scenarios should be supported:
//   - Back to lobby
//   - Switch table
//   - Minimize/maximize
//   - Disconnect
//   - Force close
//   - Live reload (IS_DEV)
//   - Force reload (IS_DEV)

// FIXME: Try eliminate excessive re-renders by:
//   - by patching https://github.com/satya164/react-native-tab-view
//   - by introducing a custom tab navigator (not part of the react navigation)
//   - by optimizing shouldHideBlocker reactive behavior
//     - use MobX's intercept (https://mobx.js.org/intercept-and-observe.html)
//     - use a manually-updated custom reactive field (allows to eliminate 1-2 re-renders)
// Uncomment to debug re-rendering. Remove all logs once resolved.
const DEBUG_RERENDERS = false

// - Enables MobX state tracing, shows what exactly triggers state updates
// [mobx.trace] 'observer' tracing enabled
// - Following is the very first render of out PokerTableMain = OK
// 1604246764668 STARTING POKER-TABLE-MAIN:  {"canRender":false,"openTablesLength":0,"shouldHideBlocker":false}
// 1604246764669 Inside modals useMemo...
// 1604246764669 Inside tables useMemo...
// - Entering useEffect and opening all tables passed through params
// 1604246764679 Mounting PokerTableMain...
// 1604246764679 Opening tables:  [{"id":"103381","roomId":103381,"serverId":1,"tournamentId":417490,"gameType":1,"lobbyId":1,"serverURL":"prodcash.pokerbaazi.com:80","gameId":1}]
// - Adding a table into openTables still triggers a re-render, since shouldHideBlocker depends on it (openTables).
// - Even though the return value of shouldHideBlocker doesn't change, reactivity chain is still there!
// [mobx.trace] 'observer' is invalidated due to a change in: 'ObservableObject@33.shouldHideBlocker'
// 1604246764685 Showing blocker...
// - Following excessive re-render comes directly from reactive updates of shouldHideBlocker
// 1604246764688 STARTING POKER-TABLE-MAIN:  {"canRender":false,"openTablesLength":1,"shouldHideBlocker":false}
// 1604246764689 Calling setCanRender(true)
// - Following re-render comes from setCanRender(true) = OK
// 1604246764689 STARTING POKER-TABLE-MAIN:  {"canRender":true,"openTablesLength":1,"shouldHideBlocker":false}
// 1604246764690 Inside modals useMemo...
// 1604246764690 Rendering modals...
// 1604246764690 Inside tables useMemo...
// 1604246764690 Rendering tables...
// 1604246764966 STARTING POKER-TABLE-MAIN:  {"canRender":true,"openTablesLength":1,"shouldHideBlocker":false}
// [mobx.trace] 'observer' is invalidated due to a change in: 'ObservableObject@33.shouldHideBlocker'
// [mobx.trace] 'observer' is invalidated due to a change in: 'ObservableObject@33.shouldHideBlocker'
// [mobx.trace] 'observer' is invalidated due to a change in: 'ObservableObject@33.shouldHideBlocker'
// 1604246766156 STARTING POKER-TABLE-MAIN:  {"canRender":true,"openTablesLength":1,"shouldHideBlocker":true}
// 1604246767416 Hiding blocker...
// - Following re-render comes from `navigation.navigate(store.PokerTables.activeTable.identifier)`
// 1604246767441 STARTING POKER-TABLE-MAIN:  {"canRender":true,"openTablesLength":1,"shouldHideBlocker":true}

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {

  const store = useStores()
  const navigation = useNavigation()
  const blockerRef = useRef(null)

  const [canRender, setCanRender] = useState(false)

  if (DEBUG_RERENDERS) {
    trace(true)
    console.log(Date.now(), '---> Rendering PokerTableMain: ', JSON.stringify({
      canRender,
      openTablesLength: store.PokerTables.openTables.length,
      shouldHideBlocker: store.PokerTables.shouldHideBlocker,
    }))
  }

  const onActiveScreenChange = useCallback((activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      table.setShouldQueueEvents(!activeScreens.includes(index))
    })
  }, [])

  const onComponentUnmount = useCallback(() => {
    if (store.PokerTables.activeTable) {
      store.PokerTables.activeTable.setShouldQueueEvents(true)
    }
  }, [])

  const handleOpenMenu = useCallback(() => {
    store.PokerModals.setShowPokerMenu(true)
  }, [])

  const handleOpenStats = useCallback(() => {
    if (store.PokerTables.activeTable.lobbyId === 1) {
      store.PokerModals.setShowGameStats({ isVisible: true })
    } else {
      store.PokerModals.setShowMiniTourneyLobby(true)
    }
  }, [])

  const handleOpenTable = useCallback(async (table) => {
    requestAnimationFrame(() => {
      navigation.navigate(table.id)
    })
  }, [])

  const handleJoinTable = useCallback(async () => {

    // store.PokerTables.updateReady(false)

    DEBUG_RERENDERS && console.log(Date.now(), 'Showing blocker... (inside handleJoinTable)')

    // Forcefully show blocker screen before similar table tab is rendered
    // FIXME: What about showing/hiding game table blocker with re-renders only?
    blockerRef.current.show(BLOCKER_FADE_DURATION, TABLE_INIT_MESSAGE)

    const table = await store.PokerTables.joinTable()

    if (!table) {
      Alert.alert('Information', 'No similar table found!', [{
        // FIXME: What about showing/hiding game table blocker with re-renders only?
        onPress: () => blockerRef.current.hide(BLOCKER_FADE_DURATION)
      }])
    }
  }, [])

  useEffect(() => {

    DEBUG_RERENDERS && console.log(Date.now(), 'Mounting PokerTableMain...')

    KeepAwake.activateKeepAwake()

    ;(async () => {

      // store.PokerTables.updateReady(false)

      const openTableCount = store.PokerTables.openTables.length
      const openTableIds = (props.route && props.route.params && props.route.params.openTableIds) || []

      DEBUG_RERENDERS && console.log(Date.now(), 'Opening tables: ', JSON.stringify(openTableIds))

      // const openTables = openTableIds.map(tableInfo => await store.PokerTables.openTable(tableInfo))
      for (let i = 0; i < openTableIds.length; i++) {
        await store.PokerTables.openTable(openTableIds[i])
      }

      DEBUG_RERENDERS && console.log(Date.now(), 'Calling setCanRender(true)')

      setCanRender(true)

    })()

    return () => {

      DEBUG_RERENDERS && console.log(Date.now(), 'Unmounting PokerTableMain...')

      KeepAwake.deactivateKeepAwake()
      onComponentUnmount()
    }

  }, [])

  useEffect(() => {
    if (!store.PokerTables.shouldHideBlocker) {
      DEBUG_RERENDERS && console.log(Date.now(), 'Showing blocker...')
      // FIXME: What about showing/hiding game table blocker with re-renders only?
      blockerRef.current.show(0, TABLE_INIT_MESSAGE)
    } else {
      DEBUG_RERENDERS && console.log(Date.now(), 'Hiding blocker...')
      // FIXME: What about showing/hiding game table blocker with re-renders only?
      blockerRef.current.hide(BLOCKER_FADE_DURATION)
      requestAnimationFrame(() => {
        navigation.navigate(store.PokerTables.activeTable.identifier)
      })
    }
  }, [store.PokerTables.shouldHideBlocker])

  const modals = useMemo(() => {
    DEBUG_RERENDERS && console.log(Date.now(), 'Inside modals useMemo...')
    return !canRender ? null : (
      <>
        {DEBUG_RERENDERS && console.log(Date.now(), 'Rendering modals...')}
        <PokerModalMenu />
        <PokerModalBuyIn />
        <PokerModalGameTableStats />
        <PokerModalSettings />
        <PokerModalTheme />
        <PokerModalTopup />
        <PokerModalChat/>
        <PokerModalHandHistory />
        <PokerModalPlayerDetails />
      </>
    )
  }, [canRender])

  const tables = useMemo(() => {
    DEBUG_RERENDERS && console.log(Date.now(), 'Inside tables useMemo...')
    return (!canRender || !store.PokerTables.openTables.length) ? null : (
      <>
        {DEBUG_RERENDERS && console.log(Date.now(), 'Rendering tables...')}
        <Tab.Navigator
          lazy={false}
          backBehavior={'none'}
          sceneContainerStyle={styles.TabSceneContainerStyle}
          tabBar={props => (
            <PokerTableTabs {...props}
              handleOpenTable={handleOpenTable}
              handleJoinSimilarTable={handleJoinTable}
              onActiveScreenChange={onActiveScreenChange}
            />
          )}
        >
          {store.PokerTables.openTables.map((table, index) => (
            <Tab.Screen key={table.id} name={table.id}>
              {() => <PokerTableView table={table} />}
            </Tab.Screen>
          ))}
        </Tab.Navigator>
      </>
    )
  }, [canRender, store.PokerTables.openTables.length])

  return (
    <View style={styles.Container}>

      <StatusBar hidden={true} />

      <GameBlocker ref={blockerRef} message={TABLE_INIT_MESSAGE}/>

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => handleOpenMenu()}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => handleOpenStats()}>
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {modals}

      {tables}

    </View>
  )
})
