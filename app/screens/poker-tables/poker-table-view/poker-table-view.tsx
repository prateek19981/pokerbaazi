import React, { useEffect, useCallback, useRef, memo } from 'react'
import { AppState, AppStateStatus, StyleSheet, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { autorun } from 'mobx'
import { PortalHost } from '@gorhom/portal'

import { CustomPressable, ScreenBlockerNew, ScreenBlockerRef } from '@components'
import { AppHaptics, Device, RequestTrace, TRACK_EVENTS, trackCustomEventFB, trackEventCleverTap, images, TRACE_TYPE } from '@utils'
import { GameVariants, SEAT_SHIFT_PROGRESS } from '@constants'
import { PokerTableType, useStores } from '@models'
import { ErrorHandler, Logger } from '@services'
import { translate } from '@translate'
import { colors } from '@theme'
import { Environment } from '../../../models/environment.ts'

import { useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameBlocks } from './import/use-game-blocks'
import { useGameEvents } from './import/use-game-events'

import { getTheme, TableThemeType } from './assets'

import { TableHandHistoryButton } from './components/table-hand-history-button/table-hand-history-button'
import { TableChatButton } from './components/table-chat-button/table-chat-button'
import { TableLeaderboardButton } from './components/table-leaderboard-button'
import { TableFTDBonusButton } from './components/table-bonus-button/table-bonus-button'
import { TableRemoveChipsButton } from './components/table-remove-chips/table-remove-chips'
import { getGameListType } from '../../../utils/game'
import { TableMissionsProgressButton } from './components/table-missions/table-missions-progress-button/table-missions-progress-button'
import { TableInfoButton } from './components/table-info-button/table-info-button'
import { TableTopUpButton } from './components/table-top-up-button/table-top-up-button'
import { useGameTests } from './import/use-game-tests'
import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'

import { styles } from './poker-table-view.styles'
import { ThemeConfigData } from '../poker-modals'
import { CustomImageXFade } from './components/custom-image-xfade'

interface PokerTableViewProps {
  roomId: number|string
  sharedComponents: SharedComponentsRef
  handleJoinSimilarTable: () => void
  hideAllModals: () => void
}

const PERIMETER_POINTS_COUNT = 100

const TableDebugButtons = observer(({ points, blocks, modals, table }: any) => {
  const store = useStores()
  const tests = useGameTests(points, blocks, modals, table)
  if (store.DebuggerStore.gameTableDebugEnabled) {
    return tests.renderButtons()
  }
  return null
})

export const PokerTableView = memo((props: PokerTableViewProps) => {

  const { roomId, sharedComponents, handleJoinSimilarTable, hideAllModals } = props
  const store = useStores()
  const table = store.PokerTables.openTables.find((table) => table.roomId === roomId) as PokerTableType
  const blockerRef = useRef<ScreenBlockerRef>(null)
  const navigation = useNavigation()

  const prevRoomId = useRef<number>(null)

  const points = useGamePoints(table?.id, table?.numberOfSeats || 6, table?.numberOfCards || 2, PERIMETER_POINTS_COUNT)
  const modals = useGameModals(table, sharedComponents, handleJoinSimilarTable)
  const blocks = useGameBlocks(table, points, modals, sharedComponents)
  const events = useGameEvents(table, points, blocks, modals, sharedComponents)
  const appStateRef = useRef(AppState.currentState)
  const appMinimizeTime = useRef<number>(0)
  const appMaximizeTime = useRef<number>(0)
  const isEventSent = useRef(false)
  const customBackgroundRef = useRef(null)
  const customDeskRef =  useRef(null)
  const customTableTopUpRef = useRef(null)

  const { backgroundType, deskType } = table?.tableThemeSettings || {}

  const handleThemeRefUpdate = (): void => {
    if (sharedComponents.background.current) {
      sharedComponents.background.current[table.roomId] = customBackgroundRef.current
    }
    if (sharedComponents.desk.current) {
      sharedComponents.desk.current[table.roomId] = customDeskRef.current
    }
    if (sharedComponents.topUpButton.current) {
      sharedComponents.topUpButton.current[table.roomId] = customTableTopUpRef.current
    }
  }

  const trackTableOpened = useCallback(() => {
    const gameState = table?.c?.gameState
    const listType = getGameListType(gameState)
    RequestTrace.stopCustomTrace(TRACE_TYPE.TABLE_JOINING, table?.serverAddress)
    let eventName
    if (Device.isFree) {
      eventName = gameState?.isTourney ? TRACK_EVENTS.FREE_TOURNAMENT_JOINED : TRACK_EVENTS.FREE_CASH_GAME_JOINED
    } else {
      eventName = gameState?.isTourney ? TRACK_EVENTS.TOURNAMENT_JOINED : null
    }
    if (eventName) {
      trackCustomEventFB(eventName, store.AuthStore, { roomId: table?.roomId })
      trackEventCleverTap(eventName, store.AuthStore, {
        roomId: table.roomId,
        gameType: GameVariants[table.gameId],
        listType,
        bigBlind: gameState.gameBigBlind,
        screenName: store.NavigationState.currentRouteName || ''
      })
    }
  }, [])

  const handleEvent = useCallback((type: string, event: string, params: any) => {

    ErrorHandler.addBreadcrumb(`TableView::handleEvent - roomId: ${table.serverAddress}|${table.roomId}, type: ${type} event: ${event}`)
    const gameState = table?.c?.gameState
    // Update table model immediately, queue is for animations only.
    if (type === 'data') {

      // table.updateModel(event, params)
      gameState?.updateGameState(event, params)

    } else if (type === 'animation') {

      if (event === 'table-init') {
        table.eventQueueManager.clearEventQueue() // Sometimes we have multiple table-init events because of transport error which might get added to event-queue multiple times
      }

      // Adding all events in eventQueue if it comes before table-init
      // Happening in the case of NGE tables
      if (!table.initialized && table.newGameEngine) {
        Logger.log(`PokerTableView::handleEvent 2 - addEventToQueue, event: ${event} roomId: ${table.roomId}`)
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
          table.setReplacingTable(false)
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
        (table.newGameEngine && table.eventQueueManager.checkInitEvent() && (event === 'table-zoom-players-show' || event === 'table-hide-finding-opponents'))
      ) {
        Logger.log(`PokerTableView::handleEvent 2 - addEventToQueue, event: ${event} roomId: ${table.roomId}, isReady: ${table.isReady}, isAnimationShiftSeats: ${table.isAnimationShiftSeats}`)
        table.eventQueueManager.addEventToQueue(event, params)
      } else {
        table.eventQueueManager.emit('model', event, params)
      }
    }
  }, [])

  useFocusEffect(useCallback(() => {
    if (table) {
      table.c?.gameState?.setState({ isTableActive: true })

      if (table.isReady) {
        table.eventQueueManager.executeEventQueue(false)
      }
    }
  }, []))

  const appStateHandler = (nextAppState: AppStateStatus) => {
    const appState = appStateRef.current
    Logger.log(`PokerTableView::appStateHandler - nextAppState: ${nextAppState}, appState: ${appState}, roomId: ${table.roomId}`)

    if (appState !== 'active' && nextAppState === 'active' && table.connected) { // MAXIMIZE
      // Firing dummy table-connect to clear open cards
      appMaximizeTime.current = Date.now()
      if (appMaximizeTime.current - appMinimizeTime.current > 5000) {
        Logger.log(`PokerTableView::appStateHandler - Re-init table, roomId: ${table.roomId}`)
        table.setInitialized(false)
        // Firing dummy table-connect to clear open cards
        table.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
      }
    } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') { // MINIMIZE
      appMinimizeTime.current = Date.now()
    }

    if (table.newGameEngine && nextAppState === 'background') {
      Logger.log('PokerTableView::appStateHandler - setInitiaze false')
      table.setInitialized(false)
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

    ErrorHandler.addBreadcrumb(`TableView - MOUNT - roomId: ${table.serverAddress}|${table.roomId}`)
    handleThemeRefUpdate()

    const disposer1 = autorun(() => {

      (async (_) => {

        ErrorHandler.addBreadcrumb(`TableView::disposer1 - roomId: ${table.serverAddress}|${table.roomId}, connected: ${table.connected}, initialized: ${table.initialized}, blocksReady: ${table.blocksReady}, hideBlocker: ${table.hideBlocker}`)
        // table.connected && table.initialized && table.blocksReady && table.hideBlocker
        if (store.isAppMinimized) {}

        // 00 - If isReconnecting is false, do nothing
        else if (table.isReconnecting) {
          // table.newGameEngine && store.isNgeMainLobbyConnected && table.connect()

          ErrorHandler.addBreadcrumb(`TableView::disposer1 - isReconnecting - do nothing, - roomId: ${table.serverAddress}|${table.roomId}`)

        }

        // 01 - Connecting game table socket
        else if (!table.connected && !table.initialized) {

          ErrorHandler.addBreadcrumb(`TableView::disposer1 - Connecting game table socket, roomId: ${table.serverAddress}|${table.roomId}`)
          RequestTrace.startCustomTrace(TRACE_TYPE.TABLE_CONNECT, table?.serverAddress)
          const startTime = performance.now()
          await table.connect()
          RequestTrace.stopCustomTrace(TRACE_TYPE.TABLE_CONNECT, table?.serverAddress)
          const endTime = performance.now()
        }

        // 02 - Initializing game table
        else if (table.connected && !table.initialized) {

          ErrorHandler.addBreadcrumb(`TableView::disposer1 - Initializing game table, roomId: ${table.serverAddress}|${table.roomId}`)
          RequestTrace.startCustomTrace(TRACE_TYPE.TABLE_INIT, table?.serverAddress)
          await table.initialize()
          RequestTrace.stopCustomTrace(TRACE_TYPE.TABLE_INIT, table?.serverAddress)

        } else if (table.connected && table.initialized && table.blocksReady && !table.hideBlocker) {

          ErrorHandler.addBreadcrumb(`TableView::disposer1 - Everything's ready, roomId: ${table.serverAddress}|${table.roomId}`)

          table.setHideBlocker(true)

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

          ErrorHandler.addBreadcrumb(`TableView::disposer1 - Blocker is hidden, roomId:  ${table.serverAddress}|${table.roomId}`)

          table.eventQueueManager.executeEventQueue(false)

          if (!isEventSent.current) {
            isEventSent.current = true
            trackTableOpened()
          }

        }

      })(`${table.connected}, ${table.initialized}, ${table.blocksReady}, ${table.hideBlocker}, ${store.PokerTables.isJoinSimilarInProgress}, ${store.isAppMinimized}`)

    })

    const disposer2 = autorun(() => {

      ((_) => {

        ErrorHandler.addBreadcrumb(`TableView::disposer2 - roomId: ${table.serverAddress}|${table.roomId}`)
        if (table?.roomId !== prevRoomId.current && prevRoomId.current !== null) {
          handleThemeRefUpdate()

          // Updating handler when the room id changes due to exiting or replacing a table
          prevRoomId.current = table?.roomId

          // Hide animation blocks (user feedback first).
          // blocks.hideBlocks().then(() => {})

          ErrorHandler.addBreadcrumb(`TableView::disposer2 - Detaching Event Listener, roomId: ${table.serverAddress}|${table.roomId}, uniquePlayerId: ${table?.uniquePlayerId} `)
          // When our game table screen unmounts, we should stop event handling ASAP,
          // before DOM stops being unavailable and this results in an exception.
          table.eventQueueManager.detachQueueHandler()
          table.c.detachEventHandler()

          // Pass events from connector to event queue
          table.c.attachEventHandler(handleEvent)

          ErrorHandler.addBreadcrumb(`TableView::disposer2 - Attaching Event Listener, roomId: ${table.serverAddress}|${table.roomId}, uniquePlayerId: ${table?.uniquePlayerId} `)
          // Update game table and start animation
          table.eventQueueManager.attachQueueHandler(events.handleMain)
        }

      })(`${table?.roomId}`)

    })

    const disposer3 = autorun(() => {

      ((_) => {

        if (table.c) {

          // This is to make sure we have updated handleMain registered by attachQueueHandler
          ErrorHandler.addBreadcrumb(`TableView::disposer3 - Detaching Event Listener, roomId: ${table.serverAddress}|${table.roomId}, uniquePlayerId: ${table?.uniquePlayerId} `)
          table.eventQueueManager.detachQueueHandler()
          table.c.detachEventHandler()

          // Pass events from connector to event queue
          table.c.attachEventHandler(handleEvent)

          ErrorHandler.addBreadcrumb(`TableView::disposer3 - Attaching Event Listener, roomId: ${table.serverAddress}|${table.roomId}, uniquePlayerId: ${table?.uniquePlayerId} `)
          // Update game table and start animation
          table.eventQueueManager.attachQueueHandler(events.handleMain)

        }

      })(`${table.c}`)

    })

    const disposer4 = autorun(() => {
      ((_) => {
        ErrorHandler.addBreadcrumb(`TableView::disposer4 - Detaching Event Listener, roomId: ${table.serverAddress}|${table.roomId}, isReady: ${table?.isReady}, isAnimationShiftSeatsFinished: ${table?.isAnimationShiftSeatsFinished}, isTableActive: ${table.c?.gameState?.isTableActive}`)

        if (table.isReady && table.c?.gameState?.isTableActive && table.isAnimationShiftSeatsFinished) {
          table.eventQueueManager.executeEventQueue(false)

          if (table.isAnimationShiftSeatsFinished) {
            table.setShiftSeats(SEAT_SHIFT_PROGRESS.DEFAULT)
          }
        }
      })(`${table.isAnimationShiftSeatsFinished}`)
    })

    return () => {

      ErrorHandler.addBreadcrumb(`TableView::UNMOUNT - roomId: ${table.serverAddress}|${table.roomId}, uniquePlayerId: ${table?.uniquePlayerId} `)
      appStateListener?.remove()

      // Dispose autorun listeners
      disposer1()
      disposer2()
      disposer3()
      disposer4()

      // Hide animation blocks (user feedback first).
      blocks.hideBlocks()

      ErrorHandler.addBreadcrumb(`TableView::UNMOUNT - Detaching Event Listener, roomId: ${table.serverAddress}|${table.roomId}, uniquePlayerId: ${table?.uniquePlayerId} `)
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
      ((_) => {
        if (!table.isTableClosed && !store.PokerTables.isScreenBlockerVisible && (table.pingDisconnect || table.isReconnecting)) {
          blockerRef.current?.show('Reconnecting....')
        } else if (!table.initialized || !table.isReady) {
          blockerRef.current?.show('Initializing.....')
        } else {
          blockerRef.current?.hide()
        }
      })(`${table.pingDisconnect}, ${table.isReconnecting}, ${table.isTableClosed}, ${store.PokerTables.isScreenBlockerVisible}, ${table.initialized}, ${table.isReady}`)

    })
    return () => {
      disposer()
    }
  }, [])

  const onTableLongPress = useRef(() => {
    const gameState = table?.c?.gameState

    let customPreviewImageSource: { uri: string } | null = null
    if (gameState?.isAllInFold) customPreviewImageSource = images.image_desk_tourney_aof
    else if (gameState?.isZoomGame) customPreviewImageSource = images.image_desk_tourney_zoom
    else if (gameState?.isFinalGame) customPreviewImageSource = getTheme(TableThemeType.DESK, { isTourney: true, id: gameState?.finalTableThemeId || 0 })
    else if (gameState?.tableThemeId) customPreviewImageSource = getTheme(TableThemeType.DESK, { isTourney: true, id: gameState?.tableThemeId })

    const themeConfig: ThemeConfigData = {
      themeEnabled: !gameState?.isFinalGame && !gameState?.tableThemeId && !gameState?.isAllInFold && !gameState?.isZoomGame,
      cardEnabled: true,
      cardBackEnabled: true,
      customPreviewImageSource
    }
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    sharedComponents?.theme?.current?.show(themeConfig)
  }).current

  const onBlockerTimeout = useRef(() => {
    blockerRef.current?.showButton()
  }).current

  const onBlockerButtonPress = useRef(() => {
    Environment.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
    store.PokerTables.getUserJoinedRooms()
    store.PokerTables.clearNotReadyTables()
    blockerRef.current?.hideButton()
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  }).current

  return (
    <View style={styles.Container}>

      <CustomImageXFade
        ref={customBackgroundRef}
        source={getTheme(TableThemeType.BACKGROUND, { id: backgroundType, isTourney: table.isTourney })}
        style={StyleSheet.absoluteFill}
      />

      <TableFTDBonusButton table={table} />
      {table?.isLeaderboardEnabled ? <TableLeaderboardButton sharedComponents={sharedComponents} table={table} /> : null}

      <TableMissionsProgressButton table={table} sharedComponents={sharedComponents} />
      {table?.isTableAllInFold || table?.isSuperHoldem
        ? (
          <TableInfoButton sharedComponents={sharedComponents} table={table} modals={modals} />
        )
        : null}

      <CustomPressable animated={false} style={styles.TableContainer} onLongPress={onTableLongPress}>

        <CustomImageXFade
          ref={customDeskRef}
          source={getTheme(TableThemeType.DESK, { id: deskType, isTourney: table.isTourney })}
          style={styles.TableBackground}
          contentFit={'contain'}
        />

        {blocks.renderBlocks()}

        <TableHandHistoryButton sharedComponents={sharedComponents} table={table}/>
        <TableChatButton sharedComponents={sharedComponents} table={table}/>
        <TableTopUpButton ref={customTableTopUpRef} sharedComponents={sharedComponents} table={table} />
        {table?.isTableAllInFold ? <TableRemoveChipsButton table={table} /> : null}
        <TableDebugButtons table={table} points={points} blocks={blocks} modals={modals} />
      </CustomPressable>

      {modals.renderModals()}
      <PortalHost name={'OutsTooltip'} />
      <ScreenBlockerNew
        ref={blockerRef}
        onOpen={hideAllModals}
        timeout={15000}
        onTimeout={onBlockerTimeout}
        buttonText={translate('pokerTable.retry')}
        onButtonPress={onBlockerButtonPress}
        backgroundColor={colors.palette.black00D9}
      />

    </View>
  )

}, () => false)

PokerTableView.displayName = 'PokerTableView'
