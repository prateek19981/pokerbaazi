import React, { useEffect, useCallback, useRef, memo } from 'react'
import { AppState, AppStateStatus, StyleSheet, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { autorun } from 'mobx'

import { useStores } from '@models'
import { AppHaptics, Device, TRACK_EVENTS, trackCustomEventFB, trackEventCleverTap } from '@utils'

import { useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameBlocks } from './import/use-game-blocks'
import { useGameEvents } from './import/use-game-events'
import { useGameTests } from './import/use-game-tests'

import { tableBackgrounds, tableDesks } from './assets'

import { PokerTableViewProps } from './poker-table-view.props'
import { styles } from './poker-table-view.styles'
import { TableHandHistoryButton } from './components/table-hand-history-button/table-hand-history-button'
import { TableChatButton } from './components/table-chat-button/table-chat-button'
import { TableLeaderboardButton } from './components/table-leaderboard-button'
import { TableFTDBonusButton } from './components/table-bonus-button/table-bonus-button'
import { Logger } from '@baazi-games/rn-services-logger'
import { TableRemoveChipsButton } from './components/table-remove-chips/table-remove-chips'
import { CustomImage, CustomPressable, ScreenBlockerNew } from '@components'
import { TableCoinsPopupButton } from './components/table-coins-popup-button/table-coins-popup-button'
import { GAME_ID, GameVariants, TOURNEY_TYPE } from '@constants'
import { getGameListType } from '../../../utils/game'
import { TableMissionsProgressButton } from './components/table-missions/table-missions-progress-button/table-missions-progress-button'
import { TableInfoButton } from './components/table-info-button/table-info-button'
import { TableTopUpButton } from './components/table-top-up-button/table-top-up-button'
import { translate } from '@translate'
import { colors } from '@theme'
import { ScreenBlockerType } from '../../../components/screen-blocker/screen-blocker.props'

const PERIMETER_POINTS_COUNT = 100

const TableDebugButtons = ({ points, blocks, modals, table }) => {
  return null

  const tests = useGameTests(points, blocks, modals, table)
  return tests.renderButtons()
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = memo(props => {

  const { roomId, sharedComponents, handleJoinSimilarTable } = props
  const store = useStores()
  const table = store.PokerTables.openTables.find((table) => table.roomId === roomId)
  const blockerRef = useRef<ScreenBlockerType>(null)
  const navigation = useNavigation()

  const prevRoomId = useRef<number>(null)

  const points = useGamePoints(table.id, table.numberOfSeats || 6, table.numberOfCards || 2, PERIMETER_POINTS_COUNT)
  const modals = useGameModals(table, sharedComponents, handleJoinSimilarTable)
  const blocks = useGameBlocks(table, points, modals, sharedComponents)
  const events = useGameEvents(table, points, blocks, modals, sharedComponents)
  const appStateRef = useRef(AppState.currentState)
  const appMinimizeTime = useRef(null)
  const appMaximizeTime = useRef(null)
  const isEventSent = useRef(false)

  const trackTableOpened = useCallback(() => {
    const gameState = table?.c?.gameState
    let eventName
    if (Device.isFree) {
      eventName = gameState?.isTourney ? TRACK_EVENTS.FREE_TOURNAMENT_JOINED : TRACK_EVENTS.FREE_CASH_GAME_JOINED
    } else {
      eventName = gameState?.isTourney ? TRACK_EVENTS.TOURNAMENT_JOINED : null
    }
    if (eventName) {
      trackCustomEventFB(eventName, store.AuthStore, { roomId: table?.roomId })
      const listType = getGameListType(gameState)
      trackEventCleverTap(eventName, store.AuthStore, {
        roomId: table.roomId,
        gameType: GameVariants[table.gameId],
        listType,
        bigBlind: gameState.gameBigBlind,
        screenName: store.NavigationState.currentRouteName || "",
      })
    }
  }, [])

  const handleEvent = useCallback((type: string, event: string, params: any) => {

    const gameState = table?.c?.gameState
    // Update table model immediately, queue is for animations only.
    if (type === 'data') {

      // table.updateModel(event, params)
      gameState?.updateGameState(event, params)

    } else if (type === 'animation') {

      if (event === 'table-init') {

        if (!table.newGameEngine) {
          table.eventQueueManager.clearEventQueue() // Sometimes we have multiple table-init events because of transport error which might get added to event-queue multiple times
        }
      }

      // Adding all events in eventQueue if it comes before table-init
      // Happening in the case of NGE tables
      if (!table.initialized && table.newGameEngine) {
        table.eventQueueManager.addEventToQueue(event, params)
      }

      // After handling tale-init, we're initialized.
      // Note that table-init is still in the queue
      // and will only execute in the end of table
      // initialization.
      if (event === 'table-init' && !table.initialized) {

        table.setInitialized(true)
        if (table.newGameEngine) {
          table.setShiftingTable(false)
          table.eventQueueManager.sortEvents()
          return
        }
      }

      if (event === 'table-closed') {
        table.eventQueueManager.emit('model', event, params)
        return
      }

      // Ignore any events before table-init is received.
      if (event !== 'table-init' && !table.initialized) {
        return
      }

      // Reset event queue upon receiving table-reset
      if (event === 'table-reset') {
        // Resetting userList when table-init getting cleared in eventQueue
        // causing player invisible issue for nge
        if (table.newGameEngine && !table.isZoom && table.eventQueueManager.checkInitEvent()) {
          table.c.setUserList([])
        }
        table.eventQueueManager.clearEventQueue(false)
        table.eventQueueManager.emit('model', event, params)
        return

      } else if (event === 'table-shift-players') {

        table.eventQueueManager.clearEventQueue()
        table.replaceTable(params.roomId)
        return

      }

      if (
        // table.isReady &&
        // !table.isActive &&
        // !store.PokerTables.isJoinSimilarInProgress
        table.isReady &&
        !table.c?.gameState?.isTableActive &&
        !store.PokerTables.isJoinSimilarInProgress
      ) {
        // TODO - Is this code block working?
        table.eventQueueManager.executeEventQueue(true)
      }

      // Case - When game started event comes after Table is Ready and before executing Event queue
      // this causes invisible player issue, so adding events table-zoom-players-show and table-hide-finding-opponents
      // in event queue if event queue is not executed
      if (
        (!table.isReady) ||
        (table.isAnimationShiftSeats && event !== 'table-player-show') ||
        (table.newGameEngine && table.eventQueueManager.checkInitEvent() && (event === "table-zoom-players-show" || event === "table-hide-finding-opponents"))
      ) {
        table.eventQueueManager.addEventToQueue(event, params)
      } else {
        table.eventQueueManager.emit('model', event, params)
      }
    }
  }, [])

  useFocusEffect(useCallback(() => {
    if (table) {
      table.c?.gameState?.setState({ isTableActive: true })
      store.PokerShuffledStore.setAudioPlaying(false)

      if (table.isReady) {
        table.eventQueueManager.executeEventQueue(false)
      }
    }
  }, []))

  const appStateHandler = (nextAppState: AppStateStatus) => {
    const appState = appStateRef.current
    if (appState !== 'active' && nextAppState === 'active' && table.connected) { // MAXIMIZE
      // Firing dummy table-connect to clear open cards
      appMaximizeTime.current = Date.now()
    } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') { // MINIMIZE
      appMinimizeTime.current = Date.now()
    }

    if (appMaximizeTime.current - appMinimizeTime.current > 5000) {
      const appState = appStateRef.current
      if (appState !== 'active' && nextAppState === 'active' && table.connected) { // MAXIMIZE
        // Firing dummy table-connect to clear open cards
        table.setInitialized(false)
        table.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
      }
    }
    appStateRef.current = nextAppState
  }

  useEffect(() => {
    let appStateListener
    if (table.newGameEngine && !table.isZoom) {
      appStateListener = AppState.addEventListener('change', appStateHandler)
    }

    prevRoomId.current = table?.roomId

    table.setPointsReady(true)

    Logger.log(`PokerTableView - MOUNT`)

    const disposer1 = autorun(() => {

      // console.log('testing: ', table.connected, table.initialized, table.blocksReady, table.hideBlocker);

      (async (_) => {

        // Added setTimeout so that we navigate first and then render the blocks
        // TODO: DO we need this now ?
        // if (table.connected) {
        //   setTimeout(() => {
        //     blocks.setAreBlocksVisible(true)
        //   }, 60)
        // }

        if (store.isAppMinimized) {}

        // 00 - If isReconnecting is false, do nothing
        else if (table.isReconnecting) {
          // table.newGameEngine && store.isNgeMainLobbyConnected && table.connect()

          Logger.log(`PokerTableView - 00 - isReconnecting - do nothing, roomId: ${table.roomId}`)

        }

        // 01 - Connecting game table socket
        else if (!table.connected && !table.initialized) {

          Logger.log(`PokerTableView - 01 - Connecting game table socket, roomId: ${table.roomId}`)

          await table.connect()

        }

        // 02 - Initializing game table
        else if (table.connected && !table.initialized) {

          Logger.log(`PokerTableView - 02 - Initializing game table, roomId:  ${table.roomId}`)

          await table.initialize()

        } else if (table.connected && table.initialized && table.blocksReady && !table.hideBlocker) {

          Logger.log(`PokerTableView - 03 - Everything's ready, roomId:  ${table.roomId}`)

          table.setHideBlocker(true)

          const { gameBigBlind, isAllInFold, isZoomGame } = table?.c?.gameState || {}
          const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
          store.LeaderboardStore.fetchTableLeaderBoardData(table?.gameId, gameBigBlind, tournamentTypeId, true, table?.id)

          if (store.PokerTables.isJoinSimilarInProgress) {

            blocks.hideBlocks()
            table.setBlocksVisible(false)
            blocks.showBlocks()
          } else {

            blocks.showBlocks()
            table.setBlocksVisible(true)
            table.eventQueueManager.executeEventQueue(false)

          }

        } else if (table.connected && table.initialized && table.blocksReady && table.hideBlocker) {

          Logger.log(`PokerTableView - 04 - Blocker is hidden, roomId:  ${table.roomId}`)

          table.eventQueueManager.executeEventQueue(false)

          if (!isEventSent.current) {
            isEventSent.current = true
            trackTableOpened()
          }

        }

      })(`${table.connected}, ${table.initialized}, ${table.blocksReady}, ${table.hideBlocker}, ${store.PokerTables.isJoinSimilarInProgress}, ${store.isAppMinimized}`)

    })

    const disposer2 = autorun(() => {

      (async (_) => {

        if (table?.roomId !== prevRoomId.current && prevRoomId.current !== null) {

          // Updating handler when the room id changes due to exiting or replacing a table
          prevRoomId.current = table?.roomId

          // Hide animation blocks (user feedback first).
          // blocks.hideBlocks().then(() => {})

          Logger.error('Detaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
          // When our game table screen unmounts, we should stop event handling ASAP,
          // before DOM stops being unavailable and this results in an exception.
          table.eventQueueManager.detachQueueHandler()
          table.c.detachEventHandler()

          // Pass events from connector to event queue
          table.c.attachEventHandler(handleEvent)

          Logger.error('Attaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
          // Update game table and start animation
          table.eventQueueManager.attachQueueHandler(events.handleMain)
        }

      })(`${table?.roomId}`)

    })

    const disposer3 = autorun(() => {

      (async (_) => {

        if (table.c) {

          // This is to make sure we have updated handleMain registered by attachQueueHandler
          Logger.error('Detaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
          table.eventQueueManager.detachQueueHandler()
          table.c.detachEventHandler()

          // Pass events from connector to event queue
          table.c.attachEventHandler(handleEvent)

          Logger.error('Attaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
          // Update game table and start animation
          table.eventQueueManager.attachQueueHandler(events.handleMain)

        }

      })(`${table.c}`)

    })

    const disposer4 = autorun(() => {
      ((_) => {
        if (
          table.isReady &&
          table.c?.gameState?.isTableActive &&
          table.isAnimationShiftSeatsFinished
        ) {
          // console.log('===== YZ: Execute Event Queue')
          table.eventQueueManager.executeEventQueue(false)

          if (table.isAnimationShiftSeatsFinished) {
            table.setShiftSeats(0)
          }
        }
      })(`${table.isAnimationShiftSeatsFinished}`)
    })

    return () => {

      Logger.log(`PokerTableView - UNMOUNT`)
      appStateListener?.remove()

      // Dispose autorun listeners
      disposer1()
      disposer2()
      disposer3()
      disposer4()

      // Hide animation blocks (user feedback first).
      blocks.hideBlocks()

      Logger.error('Detaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
      // When our game table screen unmounts, we should stop event handling ASAP,
      // before DOM stops being unavailable and this results in an exception.
      table.eventQueueManager.detachQueueHandler()
      table.c.detachEventHandler()

      // To prevent crash in this case - if user is paying on table and exits app using android back button (all screens are unmounted)
      // initialized is set to false for the above case
      table.setPointsReady(false)
      table.setInitialized(false)

      // Hide blocker
      table.setHideBlocker(false)

      // Destroy if player left this table
      if (table.willDestroy) {

        // Resetting gameState from custom gameState management
        // table.c?.gameState?.resetGameState(table.roomId)

        // Destroy table data on JS/UI threads
        points.destroy(table.roomId)

        // Destroy detached table model
        table.destroy()

      }

      // IMPORTANT! We may not disconnect here, since unmount/mount cycle triggers
      // live reloads. Therefore, invalidating socket connection.
      // table.c.disconnect()

    }

  }, [])

  useEffect(() => {
    const disposer = autorun(() => {
      (async (_) => {
        if (!table.isTableClosed && (table.pingDisconnect || table.isReconnecting)) {
          blockerRef.current?.show("Reconnecting....")
        } else {
          blockerRef.current?.hide()
        }
      })(`${table.pingDisconnect}, ${table.isReconnecting}, ${table.isTableClosed}`)

    })
    return () => {
      disposer()
    }
  }, [])

  const onTableLongPress = useRef(() => {
    const gameState = table?.c?.gameState

    const themeConfig = {
      themeEnabled: !gameState?.isFinalGame && !gameState?.tableThemeId && !gameState?.isAllInFold && !gameState?.isZoomGame,
      cardEnabled: true,
      cardBackEnabled: true,
    }
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    sharedComponents?.theme?.current?.show(themeConfig)
  }).current

  const onBlockerTimeout = useRef(() => {
    blockerRef.current?.showButton()
  }).current

  const onBlockerButtonPress = useRef(() => {
    const activeTable = store.PokerTables?.activeTable
    if (activeTable?.isTutorial) {
      store.AppStateStore.setTutorialCompleted(false)
      activeTable.setTableExiting(true)
      store.PokerTables.exitTable(activeTable, false)
      activeTable.toggleTutorialPlay(false)
    }
    store.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
    store.PokerTables.setLoadUserTables(true)
    store.PokerTables.clearNotReadyTables()
    blockerRef.current?.hideButton()
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  }).current

  return (
    <View style={styles.Container}>

      <CustomImage
        ref={(ref) => { sharedComponents.background.current[roomId] = ref }}
        source={tableBackgrounds['classic']}
        style={StyleSheet.absoluteFill}
      />
      {
        (!Device.isFull || table.isTourney || table.isTableClosed || table.isTutorial || table.isPracticeTable)
          ? null
          : <TableLeaderboardButton sharedComponents={sharedComponents} table={table} />
      }
      <TableFTDBonusButton table={table} />
      <TableCoinsPopupButton sharedComponents={sharedComponents} table={table} />
      <TableMissionsProgressButton table={table} sharedComponents={sharedComponents} />
      {table?.isTableAllInFold || table?.isSuperHoldem
        ? <TableInfoButton sharedComponents={sharedComponents} table={table} modals={modals} />
        : null
      }

      <CustomPressable animated={false} style={styles.TableContainer} onLongPress={onTableLongPress}>

        <CustomImage
          ref={(ref) => { sharedComponents.desk.current[roomId] = ref }}
          source={tableDesks['classic']}
          style={styles.TableBackground}
          resizeMode={'contain'}
        />

        {blocks.renderBlocks()}

        <TableHandHistoryButton sharedComponents={sharedComponents} table={table}/>
        <TableChatButton sharedComponents={sharedComponents} table={table}/>
        <TableTopUpButton ref={(ref) => { sharedComponents.topUpButton.current[roomId] = ref }} sharedComponents={sharedComponents} table={table} />
        {table?.isTableAllInFold ? <TableRemoveChipsButton table={table} /> : null}
        {Device.isDebug ? <TableDebugButtons table={table} points={points} blocks={blocks} modals={modals}/> : null}
      </CustomPressable>

      {modals.renderModals()}

      <ScreenBlockerNew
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

}, () => false)
