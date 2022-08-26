import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, BackHandler, InteractionManager, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, ScreenBlocker, StatusBar } from '@components'
import { AppHaptics, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { FREEROLL_PRACTICE_TABS, GAME_LIST_TYPE, MAX_OPEN_TABLES } from '@constants'

import { PokerTableView } from '../poker-table-view/poker-table-view'
import { PokerTableViewNew } from '../poker-table-view-new/poker-table-view-new'
import { useGameState } from './poker-table-main-state'
import { TableStub } from './components/table-stub/table-stub'
import { useGameSharedComponents } from './import/use-game-shared-components'

import { PokerTableMainProps } from './poker-table-main.props'
import { styles } from './poker-table-main.styles'
import { Logger } from '@baazi-games/rn-services-logger'
import { CustomTabView } from '../../../components/custom-tab-view'

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const blockerRef = useRef(null)
  const tableTabViewRef = useRef(null)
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
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_CLICKED, store.AuthStore, {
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
    trackCustomEventFirebase(TRACK_EVENTS.GAME_STATS_CLICKED, store.AuthStore, {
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
      const tableIndex = store.PokerTables.openTables.findIndex(openTable => openTable.id === table.id)
      tableTabViewRef.current?.setActiveTabIndex(tableIndex)
    })
  }, [])

  const showJoinSimilarError = useRef((errorMessage?:string) => {
    Alert.alert(
      'Information',
      errorMessage || 'No similar table found!',
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Lobby",
          style: "default",
          onPress: () => {
            navigation.navigate('HomeNavigator', {
              screen: 'HomeCashGames',
              params: {
                gameListType: GAME_LIST_TYPE.CASH_GAME,
                from: 'PokerTable',
              }
            })
          }
        }
      ]
    )
  }).current

  const handleJoinTable = useRef(async () => {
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
        store.PokerTables.setJoinSimilarInProgress(true)
        const joinSimilarResponse = await store.PokerTables.activeTable.joinSimilarTable()
        store.PokerTables.setJoinSimilarInProgress(false)
        if (joinSimilarResponse.errorCode) {
          showJoinSimilarError(joinSimilarResponse.message)
        } else if (joinSimilarResponse.navigateToLobby) {
          navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
        }
      }
      else {
        store.PokerTables.setJoinSimilarInProgress(true)
        const table = await store.PokerTables.joinTable()
        if (!table) {
          store.PokerTables.setJoinSimilarInProgress(false)
          showJoinSimilarError()
        } else {
          if (blockerRef?.current) {
            await blockerRef.current.show(200, 'Joining a table...', 'cash')
          }
          store.PokerTables.setJoinSimilarInProgress(false)
          store.PokerTables.setActiveTable(table)
          const tableIndex = store.PokerTables.openTables.findIndex(openTable => openTable.id === table.id)
          tableTabViewRef.current?.setActiveTabIndex(tableIndex, false)
        }
      }
      trackCustomEventFirebase(TRACK_EVENTS.GAME_JOIN_SIMILAR_CLICKED, store.AuthStore, {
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
  }).current

  const onBlockerTimeout = useRef(() => {
    blockerRef.current && blockerRef.current.showButton()
  }).current

  const onBlockerButtonPress = useRef(() => {
    store.sfsMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
    store.PokerTables.setLoadUserTables(true)
    store.PokerTables.clearNotReadyTables()
    blockerRef.current && blockerRef.current.hideButton()
    // navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
    navigation.navigate('LobbyNavigator')
  }).current

  const onActiveIndexChange = (index) => {
    store.PokerTables.setActiveTable(store.PokerTables.openTables[index])
  }

  useFocusEffect(
    useCallback(() => {
      (async () => {
        store.AudioPlayerStore.setForcePause(true)
        const openTableIds = props?.route?.params?.openTableIds || []
        Logger.log(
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
              const tableIndex = store.PokerTables.openTables.findIndex(openTable => openTable.id === activeTable.id)
              tableTabViewRef.current?.setActiveTabIndex(tableIndex, false)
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
    store.AppStateStore.setShowVideoPlayer(false)
    Logger.log(`PokerTableMain - MOUNT`)
    return () => {
      Logger.log(`PokerTableMain - UNMOUNT`)
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      Logger.log(`PokerTableMain - FOCUS`)
      store.PokerTables.setFocused(true)

      return () => {
        Logger.log(`PokerTableMain - BLUR`)
        store.PokerTables.setFocused(false)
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
          navigation.navigate('HomePracticeGames', { tab: FREEROLL_PRACTICE_TABS.practice.name, from: 'PokerTable' })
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
        Logger.log(`PokerTableMain - BLOCK`)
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
        Logger.log(`PokerTableMain - UNBLOCK`)
        store.sfsMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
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

  const renderTable = useRef(({ item, index }) => {
    const { newBlocksEnabled } = store.AppStaticConfigStore

    return (newBlocksEnabled)
      ? <PokerTableViewNew key={item.id} roomId={item.roomId} sharedComponents={sharedComponents.componentsRef} />
      : <PokerTableView key={item.id} tableIndex={index} sharedComponents={sharedComponents.componentsRef} />
  }).current

  const tables = useMemo(() => {
    return !store.PokerTables.openTables.length ? (
      <TableStub />
    ) : (
      <CustomTabView
        ref={tableTabViewRef}
        tabsData={store.PokerTables.openTables}
        renderScreen={renderTable}
        onActiveIndexChange={onActiveIndexChange}
        renderTabs={(props) =>
          sharedComponents.tableTabs({
            ...props,
            handleOpenTable,
            handleJoinSimilarTable: handleJoinTable,
            onActiveScreenChange,
          })
        }
      />
    )

  }, [store.PokerTables.openTables.length])

  return (
    <View style={styles.Container}>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={true} />

      {tables}

      <CustomTouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={handleOpenMenu}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </CustomTouchableOpacity>

      {store.PokerTables.openTables.length ? (
        <CustomTouchableOpacity style={styles.TableTopMenuButtonStat} onPress={handleOpenStat}>
          <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
        </CustomTouchableOpacity>
      ) : null}

      {canRenderModals && sharedComponents.modals}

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
