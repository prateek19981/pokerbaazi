import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, TouchableOpacity, View, InteractionManager, BackHandler } from 'react-native'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import * as KeepAwake from 'expo-keep-awake'
import { styles } from './poker-table-main.styles'
import { PokerTableMainProps } from './poker-table-main.props'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

import { PokerModalMenu } from '../poker-modal-menu/poker-modal-menu'
import { PokerModalSettings } from '../poker-modal-settings/poker-modal-settings'
import { PokerModalTheme } from '../poker-modal-theme/poker-modal-theme'
import { PokerModalStats } from '../poker-modal-stats/poker-modal-stats'
import { PokerModalChat } from '../poker-modal-chat/poker-modal-chat'
import { PokerModalBuyIn } from '../poker-modal-buy-in/poker-modal-buy-in'
import { PokerModalTopup } from '../poker-modal-topup/poker-modal-topup'
import { PokerModalHandHistory } from '../poker-modal-hand-history/poker-modal-hand-history'
import { PokerModalPlayerDetails } from '../poker-modal-player-details/poker-modal-player-details'
import { PokerModalMiniTourney } from '../poker-modal-mini-tourney/poker-modal-mini-tourney'

import { StatusBar, ScreenBlocker, CustomImageBackground } from '@components'
import { PokerTableView } from '../poker-table-view/poker-table-view'
import { TableTabs } from './components/table-tabs/table-tabs'

import { assets } from '../poker-table-view/poker-table-view.assets'
import { useGameState } from './poker-table-main-state'
import { CustomImage } from '../../components/custom-image/custom-image'
import * as Haptics from 'expo-haptics'
import { config } from '@config'
import { GameListType } from '../../models/constants'
import { TableStub } from './components/table-stub/table-stub'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

const Tab = createMaterialTopTabNavigator()

// FIXME: Try eliminate excessive re-renders by:
//
// - by patching https://github.com/satya164/react-native-tab-view
// - by introducing a custom tab navigator (not part of the react navigation)
// - by optimizing isReady reactive behavior
//   - use MobX's intercept (https://mobx.js.org/intercept-and-observe.html)
//   - use a manually-updated custom reactive field (allows to eliminate 1-2 re-renders)
// Uncomment to debug re-rendering. Remove all logs once resolved.
//

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {

  const store = useStores()
  const navigation = useNavigation()
  const blockerRef = useRef(null)
  const activeScreenIndexRef = useRef(0)
  const isUserTurnOnInActiveTable = store.PokerTables.openTables.filter((table, index) => (table.userTabTimer && index !== activeScreenIndexRef.current)).length > 0

  const [canRenderModals, setCanRenderModals] = useState(false)

  // This monitors game table tab switching, tracks in-between-tables state
  // and supports 60-FPS accuracy. In case user is swiping in-between tables,
  // two tables will play animations simultaneously, so there is an illusion
  // of an inifinitely playing animations. Once the last pixel of any table
  // becomes invisible, that table immediately switches into a queued mode.
  const onActiveScreenChange = useCallback((activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      if (activeScreens.includes(index)) {
        activeScreenIndexRef.current = index
      }
      table.setForceActive(activeScreens.includes(index))
    })
  }, [])

  const handleOpenMenu = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
    store.PokerTables.setShowPokerMenu(true)
  }, [])

  const handleOpenStat = useCallback(() => {
    const gameState = useGameState(store.PokerTables.activeTable?.roomId)

    if (gameState.state.isTourney) {
      store.PokerTables.setShowMiniTourneyLobby({ isVisible: true })
    } else {
      store.PokerTables.setShowGameStats({ isVisible: true })
    }
  }, [store.PokerTables.activeTable])

  const handleOpenTable = useCallback(async (table) => {
    requestAnimationFrame(() => {
      navigation.navigate(table.id)
    })
  }, [])

  const handleJoinTable = useCallback(async () => {
    const gameState = useGameState(store.PokerTables.activeTable?.roomId)
    if (gameState.state?.isTourney) {
      navigation.navigate('HomeTourney')
    } else if (gameState.state?.isPrivateTable) {
      navigation.navigate('HomePrivateGames')
    } else {
      store.PokerTables.setJoinSimilarInProgress(true)
      const table = await store.PokerTables.joinTable()
      if (!table) {
        store.PokerTables.setJoinSimilarInProgress(false)
        Alert.alert(
          'Information',
          'No similar table found!',
          [
            {
              text: "Cancel",
              style: "cancel"
            },
            {
              text: "Lobby",
              style: "default",
              onPress: () => { navigation.navigate('HomeCashGames', { gameListType: GameListType.cashGame }) }
            }
          ]
        )
      } else {
        await blockerRef.current.show(200, 'Joining a table...')
        store.PokerTables.setJoinSimilarInProgress(false)
        store.PokerTables.setActiveTable(table)
        navigation.navigate(table.id, { disableAnimation: true })
      }
    }
  }, [])

  useEffect(() => {
    if (isUserTurnOnInActiveTable) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).then()
    }
  }, [isUserTurnOnInActiveTable])

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const openTableIds = (props?.route?.params?.openTableIds) || []
        console.log(Date.now(), 'PokerTableMain - OPENING TABLES, roomIds: ', openTableIds.map(id => id.roomId).join(', '))
        if (openTableIds.length) {
          const openTablePromises = openTableIds.map(tableId => store.PokerTables.openTable(tableId))
          const tables = await Promise.all(openTablePromises) // Wait till all tables open
          store.PokerTables.setActiveTable(tables[tables.length - 1])
          const activeTable = store.PokerTables.activeTable
          if (activeTable) requestAnimationFrame(() => { navigation.navigate(activeTable.id, { disableAnimation: true }) })
          if (store.PokerTables.openTables.length === 1) {
            store.PokerTables.setTransitionComplete(true)
          } else {
            InteractionManager.runAfterInteractions(() => {
              store.PokerTables.setTransitionComplete(true)
            })
          }
        }
      })()
    }, [props?.route?.params?.openTableIds])
  )

  useEffect(() => {

    // IMPORTANT! We allow rendering modals right after mounting PokerTableMain.
    // This works in conjunction with lazy={false} of <SwitchTabs.Navigator>, see app-navigator.tsx.
    // This way, PokerTableMain prerenders modals right after user logs in. This approach reduces
    // the time required to open first table, since modals are already prerendered by then.
    InteractionManager.runAfterInteractions(() => setCanRenderModals(true))

    console.log(Date.now(), 'PokerTableMain - MOUNT')
    return () => {
      console.log(Date.now(), 'PokerTableMain - UNMOUNT')
    }
  }, [])

  useFocusEffect(
    useCallback(() => {

      console.log(Date.now(), 'PokerTableMain - FOCUS')
      KeepAwake.activateKeepAwake()
      store.PokerTables.setFocused(true)

      return () => {
        console.log(Date.now(), 'PokerTableMain - BLUR')
        store.PokerTables.setFocused(false)
        KeepAwake.deactivateKeepAwake()
      }

    }, [])
  )

  useFocusEffect(
    useCallback(() => {
      const gameState = useGameState(store.PokerTables.activeTable?.roomId)

      const hardwareBackAction = () => {
        if (gameState.state?.isTourney) {
          navigation.navigate('HomeTourney')
        } else if (gameState.state?.isPrivateTable) {
          navigation.navigate('HomePrivateGames')
        } else {
          navigation.navigate('HomeCashGames', { gameListType: GameListType.cashGame })
        }
        return true
      }

      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        hardwareBackAction
      )

      return () => {
        backHandler.remove()
      }
    }, [store.PokerTables.activeTable])
  )

  useFocusEffect(
    useCallback(() => {
      if (!store.PokerTables.isReady) {

        console.log(Date.now(), 'PokerTableMain - BLOCK')
        if (store.PokerTables.isReplacingTable) {
          blockerRef.current.show(200, 'Shifting to new table...')
        } else if (store.PokerTables.isCannotConnect) {
          blockerRef.current.show(200, 'Cannot connect...')
        } else if (store.PokerTables.isReconnecting) {
          blockerRef.current.show(200, 'Reconnecting...')
        } else if (!store.PokerTables.isJoinSimilarInProgress) {
          blockerRef.current.show(0, 'Initializing...')
        }

      } else if (store.PokerTables.blocksReady) {
        console.log(Date.now(), 'PokerTableMain - UNBLOCK')
        blockerRef.current.hide(200)
      }
    }, [store.PokerTables.isReady, store.PokerTables.isReconnecting, store.PokerTables.isCannotConnect, store.PokerTables.blocksReady, store.PokerTables.isReplacingTable])
  )

  const modals = useMemo(() => {
    return !canRenderModals ? null : (
      <>
        {config.ENABLED_MODALS.pokerModalMenu && <PokerModalMenu />}
        {config.ENABLED_MODALS.pokerModalSettings && <PokerModalSettings />}
        {config.ENABLED_MODALS.pokerModalTheme && <PokerModalTheme />}
        {config.ENABLED_MODALS.pokerModalPlayerDetails && <PokerModalPlayerDetails />}
        {config.ENABLED_MODALS.pokerModalGameTableStats && <PokerModalStats />}
        {config.ENABLED_MODALS.pokerModalMiniTourney && <PokerModalMiniTourney />}
        {config.ENABLED_MODALS.pokerModalHandHistory && <PokerModalHandHistory />}
        {config.ENABLED_MODALS.pokerModalCha && <PokerModalChat />}
        {config.ENABLED_MODALS.pokerModalBuyIn && <PokerModalBuyIn />}
        {config.ENABLED_MODALS.pokerModalTopup && <PokerModalTopup />}
      </>
    )
  }, [canRenderModals])

  const tables = useMemo(() => {
    return (!store.PokerTables.openTables.length) ? (
      <TableStub/>
    ) : (
      <Tab.Navigator
        backBehavior={'none'}
        screenOptions={{ lazy: false, tabBarBounces: false }}
        sceneContainerStyle={styles.TabSceneContainerStyle}
        tabBar={props => (
          <TableTabs {...props}
            handleOpenTable={handleOpenTable}
            handleJoinSimilarTable={handleJoinTable}
            onActiveScreenChange={onActiveScreenChange}
          />
        )}
      >
        {store.PokerTables.openTables.map((table, tableIndex) => (
          <Tab.Screen key={table.roomId} name={table.id}>
            {() => <PokerTableView tableIndex={tableIndex}/>}
          </Tab.Screen>
        )
        )}
      </Tab.Navigator>
    )
  }, [store.PokerTables.openTables.length])

  return (
    <View style={styles.Container}>

      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={true}/>

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={handleOpenMenu}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={handleOpenStat}>
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {modals}

      {tables}

      <ScreenBlocker ref={blockerRef} onOpen={store.PokerTables.hideAllModal}/>

      { console.log(Date.now(), 'Rendering PokerTableMain') }

    </View>
  )
})
