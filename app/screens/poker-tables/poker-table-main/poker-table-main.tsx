import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BackHandler, InteractionManager, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, ScreenBlocker, StatusBar } from '@components'
import { AppHaptics, AppKeepAwake, TRACK_EVENTS, trackCustomEvent } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { GAME_LIST_TYPE, MAX_OPEN_TABLES } from '@constants'

import { PokerTableView } from '../poker-table-view/poker-table-view'
import { useGameState } from './poker-table-main-state'
import { TableStub } from './components/table-stub/table-stub'
import { useGameSharedComponents } from './import/use-game-shared-components'
import { PokerTableMainTopNavigator } from '../../../navigation/poker-table-main-navigator'

import { PokerTableMainProps } from './poker-table-main.props'
import { styles } from './poker-table-main.styles'
import { Logger } from '../../../services/logger'

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const blockerRef = useRef(null)
  const sharedComponents = useGameSharedComponents()
  const [canRenderModals, setCanRenderModals] = useState(false)
  // This monitors game table tab switching, tracks in-between-tables state
  // and supports 60-FPS accuracy. In case user is swiping in-between tables,
  // two tables will play animations simultaneously, so there is an illusion
  // of an infinitely playing animations. Once the last pixel of any table
  // becomes invisible, that table immediately switches into a queued mode.
  const onActiveScreenChange = useCallback((activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      table.setForceActive(activeScreens.includes(index))
    })
  }, [])

  const handleOpenMenu = useCallback(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const table = store.PokerTables.activeTable
    const gameState = table?.roomId ? useGameState(table.roomId) : { state: {} }
    if (gameState.state?.isBuyInOpen) {
      table.closeTableBuyIn()
    }
    sharedComponents?.componentsRef?.menu?.current && sharedComponents.componentsRef.menu.current.show(gameState)
    trackCustomEvent(TRACK_EVENTS.GAME_MENU_CLICKED, store.AuthStore, {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState.state?.gameBigBlind,
      gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
      isFreeRollTourney: gameState.state?.isFreeRollTourney,
      isPracticeGame: gameState.state?.isPracticeGame,
      isPrivateTable: gameState.state?.isPrivateTable,
      isSng: gameState.state?.isSng,
      isTournament: gameState.state?.isTourney,
    })
  }, [])

  const handleOpenStat = useCallback(() => {
    const table = store.PokerTables.activeTable
    const gameState = useGameState(store.PokerTables.activeTable?.roomId)
    if (gameState.state?.isTourney) {
      sharedComponents?.componentsRef?.miniTourney?.current &&
        sharedComponents.componentsRef.miniTourney.current.show(gameState)
    } else {
      sharedComponents?.componentsRef?.stats?.current && sharedComponents.componentsRef.stats.current.show(gameState)
    }
    trackCustomEvent(TRACK_EVENTS.GAME_STATS_CLICKED, store.AuthStore, {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState.state?.gameBigBlind,
      gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
      isFreeRollTourney: gameState.state?.isFreeRollTourney,
      isPracticeGame: gameState.state?.isPracticeGame,
      isPrivateTable: gameState.state?.isPrivateTable,
      isSng: gameState.state?.isSng,
      isTournament: gameState.state?.isTourney,
    })
  }, [store.PokerTables.activeTable])

  const handleOpenTable = useCallback(async (table) => {
    requestAnimationFrame(() => {
      navigation.navigate(table.id)
    })
  }, [])

  const handleJoinTable = useCallback(async () => {
    if (store.PokerTables.openTables.length < MAX_OPEN_TABLES) {
      const gameState = useGameState(store.PokerTables.activeTable?.roomId)
      if (gameState.state?.isFreeRollTourney) {
        navigation.navigate('HomePracticeGames', { from: 'PokerTable' })
      } else if (gameState.state?.isSng) {
        navigation.navigate('HomeSitAndGo', { from: 'PokerTable' })
      } else if (gameState.state?.isTourney) {
        navigation.navigate('HomeTourney', { from: 'PokerTable' })
      } else if (gameState.state?.isPrivateTable) {
        navigation.navigate('HomePrivateGames')
      } else if (gameState.state?.isZoomGame) {
        navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })

        //   const response = await store.PokerTables.activeTable.getUserBalanceInfo()
        //   const currentTableConfigId = store.PokerTables.activeTable.c.roomProperties.configId
        //   const currentConfigIdArr = store.PokerTables.openTables.filter(table => table.c.configId === currentTableConfigId)
        //   if (gameState.state?.isJoinSimilarTableAllowed && gameState?.state.maxTablesPerUser > currentConfigIdArr.length) {
        //     store.PokerTables.setJoinSimilarInProgress(true)
        //     navigation.navigate('ZoomTableStub', {
        //       ...response
        //     })
        //
        //   } else {
        //     Alert.alert(
        //       'Information',
        //       'No similar table found!',
        //       [
        //         {
        //           text: "Cancel",
        //           style: "cancel"
        //         },
        //         {
        //           text: "Lobby",
        //           style: "default",
        //           onPress: () => { navigation.navigate('HomeCashGames') }
        //         }
        //       ]
        //     )
        //   }
        // }
        // else {
        //   store.PokerTables.setJoinSimilarInProgress(true)
        //   const table = await store.PokerTables.joinTable()
        //   if (!table) {
        //     store.PokerTables.setJoinSimilarInProgress(false)
        //     Alert.alert(
        //       'Information',
        //       'No similar table found!',
        //       [
        //         {
        //           text: "Cancel",
        //           style: "cancel"
        //         },
        //         {
        //           text: "Lobby",
        //           style: "default",
        //           onPress: () => { navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' }) }
        //         }
        //       ]
        //     )
        //   } else {
        //     if (blockerRef?.current) {
        //       await blockerRef.current.show(200, 'Joining a table...', 'cash')
        //     }
        //     store.PokerTables.setJoinSimilarInProgress(false)
        //     store.PokerTables.setActiveTable(table)
        //     navigation.navigate(table.id, { disableAnimation: true })
        //   }
      }
      trackCustomEvent(TRACK_EVENTS.GAME_JOIN_SIMILAR_CLICKED, store.AuthStore, {
        miniGameTypeId: store.PokerTables.activeTable?.gameId,
        bigBlind: gameState.state?.gameBigBlind,
        gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
        isFreeRollTourney: gameState.state?.isFreeRollTourney,
        isPracticeGame: gameState.state?.isPracticeGame,
        isPrivateTable: gameState.state?.isPrivateTable,
        isSng: gameState.state?.isSng,
        isTournament: gameState.state?.isTourney,
      })
    }
  }, [])

  const onBlockerTimeout = useCallback(() => {
    blockerRef.current && blockerRef.current.showButton()
  }, [])

  const onBlockerButtonPress = useCallback(() => {
    store.sfsLobbyConnector && store.sfsLobbyConnector.setReconnectedAfterJoiningTable(false)
    store.PokerTables.setLoadUserTables(true)
    store.PokerTables.clearNotReadyTables()
    blockerRef.current && blockerRef.current.hideButton()
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  }, [])

  useFocusEffect(
    useCallback(() => {
      (async () => {
        store.AudioPlayerStore.setForcePause(true)
        const openTableIds = props?.route?.params?.openTableIds || []
        Logger.addLog(
          `${Date.now()}, 'PokerTableMain - OPENING TABLES, roomIds:  ${openTableIds
            .map((id) => id.roomId)
            .join(', ')}`,
        )
        if (openTableIds.length) {
          const openTablePromises = openTableIds.map((tableId) => store.PokerTables.openTable(tableId))
          const tables = await Promise.all(openTablePromises) // Wait till all tables open
          store.PokerTables.setActiveTable(tables[tables.length - 1])
          const activeTable = store.PokerTables.activeTable
          if (activeTable)
            requestAnimationFrame(() => {
              navigation.navigate(activeTable.id, { disableAnimation: true })
            })
          if (store.PokerTables.openTables.length === 1) {
            store.PokerTables.setTransitionComplete(true)
          } else {
            InteractionManager.runAfterInteractions(() => {
              store.PokerTables.setTransitionComplete(true)
            })
          }
        }
      })()

      return () => {
        store.AudioPlayerStore.setForcePause(false)
      }
    }, [props?.route?.params?.openTableIds]),
  )

  useEffect(() => {
    // IMPORTANT! We allow rendering modals right after mounting PokerTableMain.
    // This works in conjunction with lazy={false} of <SwitchTabs.Navigator>, see app-navigator.tsx.
    // This way, PokerTableMain pre-renders modals right after user logs in. This approach reduces
    // the time required to open first table, since modals are already pre-rendered by then.
    InteractionManager.runAfterInteractions(() => setCanRenderModals(true))

    Logger.addLog(`${Date.now()} PokerTableMain - MOUNT`)
    return () => {
      Logger.addLog(`${Date.now()} PokerTableMain - UNMOUNT`)
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      Logger.addLog(`${Date.now()} PokerTableMain - FOCUS`)
      AppKeepAwake.activateKeepAwake()
      store.PokerTables.setFocused(true)

      return () => {
        Logger.addLog(`${Date.now()} PokerTableMain - BLUR`)
        store.PokerTables.setFocused(false)
        AppKeepAwake.deactivateKeepAwake()
      }
    }, []),
  )

  useFocusEffect(
    useCallback(() => {
      const gameState = useGameState(store.PokerTables.activeTable?.roomId)

      const hardwareBackAction = () => {
        if (gameState.state?.isFreeRollTourney) {
          navigation.navigate('HomePracticeGames', { from: 'PokerTable' })
        } else if (gameState.state?.isSng) {
          navigation.navigate('HomeSitAndGo', { from: 'PokerTable' })
        } else if (gameState.state?.isTourney) {
          navigation.navigate('HomeTourney', { from: 'PokerTable' })
        } else if (gameState.state?.isPrivateTable) {
          navigation.navigate('HomePrivateGames')
        } else if (gameState.state?.isPracticeGame) {
          navigation.navigate('HomePracticeGames', { tab: 'TAB2', from: 'PokerTable' })
        } else {
          navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
        }
        return true
      }

      const backHandler = BackHandler.addEventListener('hardwareBackPress', hardwareBackAction)

      return () => {
        backHandler.remove()
      }
    }, [store.PokerTables.activeTable]),
  )

  useFocusEffect(
    useCallback(() => {
      if (!store.PokerTables.isReady) {
        Logger.addLog(`${Date.now()} PokerTableMain - BLOCK`)
        if (store.PokerTables.isReplacingTable) {
          blockerRef.current && blockerRef.current.show(200, 'Shifting to new table...')
        } else if (store.PokerTables.isCannotConnect) {
          blockerRef.current && blockerRef.current.show(200, 'Cannot connect...')
        } else if (store.PokerTables.isReconnecting) {
          blockerRef.current && blockerRef.current.show(200, 'Reconnecting...')
        } else if (!store.PokerTables.isJoinSimilarInProgress) {
          blockerRef.current && blockerRef.current.show(0, 'Initializing...')
        } else if (store.PokerTables.isJoiningSimilarTable) {
          blockerRef.current.show(200, 'Joining a table...', 'cash')
        }
      } else if (store.PokerTables.blocksReady || !store.PokerTables.openTables.length) {
        Logger.addLog(`${Date.now()} PokerTableMain - UNBLOCK`)
        store.sfsLobbyConnector && store.sfsLobbyConnector.setReconnectedAfterJoiningTable(false)
        blockerRef?.current && blockerRef.current.hide(200)
      }
    }, [
      store.PokerTables.isReady,
      store.PokerTables.isReconnecting,
      store.PokerTables.isCannotConnect,
      store.PokerTables.blocksReady,
      store.PokerTables.isReplacingTable,
      store.PokerTables.openTables.length,
      store.PokerTables.isJoiningSimilarTable,
    ]),
  )

  const renderTable = useRef((tableIndex: number) => {
    return <PokerTableView tableIndex={tableIndex} sharedComponents={sharedComponents.componentsRef} />
  }).current

  const tables = useMemo(() => {
    return !store.PokerTables.openTables.length ? (
      <TableStub />
    ) : (
      <PokerTableMainTopNavigator
        tabBar={(props) =>
          sharedComponents.tableTabs({
            ...props,
            handleOpenTable: handleOpenTable,
            handleJoinSimilarTable: handleJoinTable,
            onActiveScreenChange: onActiveScreenChange,
          })
        }
        tabs={store.PokerTables.openTables}
        renderTable={renderTable}
      />
    )
  }, [store.PokerTables.openTables.length])

  return (
    <View style={styles.Container}>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={true} />

      <CustomTouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={handleOpenMenu}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </CustomTouchableOpacity>

      {store.PokerTables.openTables.length ? (
        <CustomTouchableOpacity style={styles.TableTopMenuButtonStat} onPress={handleOpenStat}>
          <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
        </CustomTouchableOpacity>
      ) : null}
      {canRenderModals && sharedComponents.modals}

      {tables}

      <ScreenBlocker
        ref={blockerRef}
        onOpen={sharedComponents.hideAllModals}
        timeout={15000}
        onTimeout={onBlockerTimeout}
        buttonText={translate('pokerTable.retry')}
        onButtonPress={onBlockerButtonPress}
        backgroundColor={colors.palette.black00D9}
      />
    </View>
  )
})
