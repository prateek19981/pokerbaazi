import React, { useEffect, useRef } from 'react'
import { AppState, AppStateStatus, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { CustomImage, CustomImageBackground } from '@components'
import { Device, Logger, TRACK_EVENTS, trackCustomBranchEvent, trackCustomEventFB, trackEventCleverTap } from '@utils'

import { useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameBlocks } from './import/use-game-blocks'
import { useGameEvents } from './import/use-game-events'
import { useGameTests } from './import/use-game-tests'
import { TableTopUpButton } from './components/table-top-up-button/table-top-up-button'
import { TableHandHistoryButton } from './components/table-hand-history-button/table-hand-history-button'
import { TableChatButton } from './components/table-chat-button/table-chat-button'
import { TableLeaderboardButton } from './components/table-leaderboard-button/table-leaderboard-button'
import { TableFTDBonusButton } from './components/table-bonus-button/table-bonus-button'
import { TableLogsButton } from './components/table-logs-button/table-logs-button'
import { TableRemoveChipsButton } from './components/table-remove-chips/table-remove-chips'
import { TableCloseButton } from './components/table-close-button/table-close-button'
import { TableCoinsPopupButton } from '../poker-table-view-new/components/table-coins-popup-button/table-coins-popup-button'

import { tableBackgrounds, tableDesks } from './assets'
import { PokerTableViewProps } from './poker-table-view.props'
import { styles } from './poker-table-view.styles'
import { GameVariants, GAME_LIST_TYPE, LOBBY_ID } from '@constants'
import { TableNextButton } from './components/table-next-button/table-next-button'
import { TableSoundButton } from './components/table-sound-button/table-sound-button'
import { TablePauseButton } from './components/table-pause-button/table-pause-button'

const PERIMETER_POINTS_COUNT = 500

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { roomId, sharedComponents } = props

  const store = useStores()
  const table = store.PokerTables.openTables.find((table) => table.roomId === roomId)
  const tableIndex = store.PokerTables.openTables.findIndex((table) => table.roomId === roomId)
  const gameState = table?.c?.gameState
  const prevRoomId = useRef<number>(null)
  // numberOfCards, numberOfSeats - params added in table store
  // Uncomment the following lines to use these variables
  // { numberOfCards, numberOfSeats } =  table
  const points = useGamePoints()
  const modals = useGameModals(table, sharedComponents)
  const blocks = useGameBlocks(table, gameState, points, modals, sharedComponents, tableIndex)
  const events = useGameEvents(table, points, blocks, modals, sharedComponents, tableIndex)
  const tests = useGameTests(table, points, blocks, modals, sharedComponents, tableIndex)
  const appStateRef = useRef(AppState.currentState)

  const appStateHandler = async (nextAppState: AppStateStatus) => {
    const appState = appStateRef.current
    if (appState !== 'active' && nextAppState === 'active' && table.connected) { // MAXIMIZE
      // Firing dummy table-connect to clear open cards
      table.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
      table.room.initRequest()
    } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') { // MINIMIZE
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
    Logger.log(`PokerTableView - MOUNT`)

    return () => {

      Logger.log(`PokerTableView - UNMOUNT`)
      appStateListener?.remove()

      // Hide animation blocks (user feedback first).
      blocks.hideBlocks()

      Logger.error('Detaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
      // When our game table screen unmounts, we should stop event handling ASAP,
      // before DOM stops being unavailable and this results in an exception.
      table.eventQueueManager.detachQueueHandler()
      table.c.detachEventHandler()

      // Setting pointsReady to false on unmounting
      // to prevent crash in this case - if user is paying on table and exits app using android back button (all screens are unmounted)
      // initialized is set to false for the above case
      table.setPointsReady(false)
      table.setInitialized(false)

      // Destroy if player left this table
      if (table.willDestroy)
        table.destroy()

      // IMPORTANT! We may not disconnect here, since unmount/mount cycle triggers
      // live reloads. Therefore, invalidating socket connection.
      // table.c.disconnect()

    }

  }, [])

  const handleEvent = (type: string, event: string, params: any) => {
    // Update table model immediately, queue is for animations only.
    if (type === 'data') {
      // table.updateModel(event, params)
      table.c.gameState.updateGameState(event, params)
    } else if (type === 'animation') {
      if (event === 'table-init') {
        table.eventQueueManager.clearEventQueue() // Sometimes we have multiple table-init events because of transport error which might get added to event-queue multiple times
      }

      if (event === 'table-init' && !table.initialized) {
        table.setInitialized(true)
        if (table.newGameEngine) {
          table.setShiftingTable(false)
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
        table.eventQueueManager.clearEventQueue(false)
        table.eventQueueManager.emit('model', event, params)
        return

      } else if (event === 'table-shift-players') {
        table.eventQueueManager.clearEventQueue()
        table.replaceTable(params.roomId)
        return
      }

      if (
        table.isEventQueueEnabled &&
        table.isReady &&
        !table.isActive &&
        !store.PokerTables.isJoinSimilarInProgress
      ) {
        table.eventQueueManager.executeEventQueue(true)
      }

      // Case - When game started event comes after Table is Ready and before executing Event queue
      // this causes invisible player issue, so adding events table-zoom-players-show and table-hide-finding-opponents
      // in event queue if event queue is not executed
      if (
        (!table.isReady ||
          (table.lobbyId === 11 && table.eventQueueManager.checkInitEvent() && (event === "table-zoom-players-show" || event === "table-hide-finding-opponents")) ||
          (table.isEventQueueEnabled &&
            (!table.isActive || !table.blocksVisible || store.PokerTables.isJoinSimilarInProgress) &&
            params?.timestamp))
      ) {
        table.eventQueueManager.addEventToQueue(event, params)
      } else {
        table.eventQueueManager.emit('model', event, params)
      }
    }
  }

  useEffect(() => {
    (async () => {
      if (table?.roomId !== prevRoomId.current && prevRoomId.current !== null) {
        // Updating handler when the room id changes due to exiting or replacing a table

        // Hide animation blocks (user feedback first).
        blocks.hideBlocks()

        Logger.error('Detaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
        // When our game table screen unmounts, we should stop event handling ASAP,
        // before DOM stops being unavailable and this results in an exception.
        table.eventQueueManager.detachQueueHandler()
        table.c.detachEventHandler()
        prevRoomId.current = table?.roomId

        // Pass events from connector to event queue
        table.c.attachEventHandler(handleEvent)

        Logger.error('Attaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
        // Update game table and start animation
        table.eventQueueManager.attachQueueHandler(events.handleMain)
      }
    })()
  }, [table?.roomId])

  useEffect(() => {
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

  }, [table.c, gameState])

  useEffect(() => {

    // Do nothing if minimized
    if (store.isAppMinimized && table.lobbyId !== 11)
      return

    (async () => {

      // 00 - If isReconnecting is false, do nothing
      if (table.isReconnecting) {
        // table.newGameEngine && store.isSfsLobbyConnected && table.connect()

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

      }

      // 03 - Initializing game points
      else if (table.connected && table.initialized && !table.pointsReady) {

        Logger.log(`PokerTableView - 03 - Initializing game points, roomId: ${table.roomId}`)
        // Initialize points and blocks.
        points.initialize(gameState?.gameNumberOfSeats, gameState?.gameNumberOfCards, PERIMETER_POINTS_COUNT, table?.isTableAllInFold)

        // Set player seat rotation.
        // const shiftSeatId = ((table.userSeatId || table.userSeatId === 0) && table.userSeatId > -1) ? table.userSeatId : 0
        // points.shiftSeats(shiftSeatId, 0, 0)
        points.shiftSeats(0, 0)

        // Pre-animate every variable with zero duration.
        // This helps to avoid delay before first animation.
        points.shiftPoint(0, points.timing[0])
        points.shiftPoint(0, points.winner[0])
        points.shiftPoint(0, points.winner[1])
        points.shiftPoint(0, points.winner[2])
        points.shiftPoint(0, points.dealer[0])
        points.shiftPoint(0, points.dealer[1])

        // Points are ready
        // Triggers re-render during which animation blocks
        // will be rendered and mounted into the DOM.
        table.setPointsReady(true)

      }

      // 04 - Everything's ready...
      else if (table.connected && table.initialized && table.pointsReady && !table.blocksReady) {
        Logger.log(`PokerTableView - 04 - Everything's ready, roomId:  ${table.roomId}`)
        table.setHideBlocker(true)
        let eventName
        if (Device.isFree || Device.isSchool) {
          eventName = gameState?.isTourney ? TRACK_EVENTS.FREE_TOURNAMENT_JOINED : TRACK_EVENTS.FREE_CASH_GAME_JOINED
        } else {
          eventName = gameState?.isTourney ? TRACK_EVENTS.TOURNAMENT_JOINED : TRACK_EVENTS.CASH_GAME_JOINED
        }
        const listType = gameState?.isCashGame ? GAME_LIST_TYPE.CASH_GAME : gameState?.isPracticeGame ? GAME_LIST_TYPE.PRACTICE_GAME : gameState?.isZoomGame ? GAME_LIST_TYPE.ZOOM_GAME : gameState?.isPrivateTable ? GAME_LIST_TYPE.PRIVATE_GAME : ''
        trackCustomEventFB(eventName, store.AuthStore, { roomId: table.roomId })
        trackEventCleverTap(eventName, store.AuthStore, {
          roomId: table.roomId,
          gameType: GameVariants[table.gameId],
          listType,
          screenName: store.NavigationState.currentRouteName || "",
        }, true)
        trackCustomBranchEvent(eventName, store.AuthStore, { roomId: table.roomId.toString() })
      } else if (table.connected && table.initialized && table.pointsReady && table.blocksReady) {
        if (store.PokerTables.isJoinSimilarInProgress) {
          await blocks.hideBlocks()
        } else {
          await blocks.showBlocks()
          table.setBlocksVisible(true)
          table.eventQueueManager.executeEventQueue(false)
        }
      }
    })()
  }, [store.isAppMinimized, table.connected, table.initialized, table.pointsReady, table.blocksReady, store.PokerTables.isJoinSimilarInProgress])

  useEffect(() => {
    if (table.isReady && table.isActive) {
      table.eventQueueManager.executeEventQueue(false)
    }
  }, [table.isReady, table.isActive])

  useEffect(() => {
    if (table.isReady) {
      table.eventQueueManager.executeInitEvent()
    }
  }, [table.isReady])

  useEffect(() => {
    if (!store.PokerTables.isShowHandStrengthSelected) {
      blocks.handStrength?.current?.hide()
      modals.handStrengthMeter?.current?.hide()
    } else {
      if (gameState?.userSeated) {
        modals.handStrengthMeter?.current?.show()
      }
    }
  }, [store.PokerTables.isShowHandStrengthSelected])

  return (
    <CustomImageBackground
      imageRef={(ref) => { sharedComponents.background.current[tableIndex] = ref }}
      source={tableBackgrounds['classic']}
      style={styles.Container}
    >

      <TableTopUpButton sharedComponents={sharedComponents} gameState={gameState} table={table} />
      <TableRemoveChipsButton sharedComponents={sharedComponents} gameState={gameState} table={table} />
      <TableLeaderboardButton sharedComponents={sharedComponents} gameState={gameState} table={table} />
      <TableFTDBonusButton gameState={gameState} table={table} />
      <TableLogsButton modals={modals} table={table} gameState={gameState}/>
      <TableCoinsPopupButton sharedComponents={sharedComponents} gameState={gameState} table={table} roomId={roomId} />
      <TableCloseButton modals={modals} table={table} gameState={gameState}/>
      <TableNextButton modals={modals} table={table} gameState={gameState}/>
      <TableSoundButton modals={modals} table={table} gameState={gameState}/>
      <TablePauseButton modals={modals} table={table} gameState={gameState}/>

      <View style={styles.TableContainer}>
        <CustomImage
          ref={(ref) => { sharedComponents.desk.current[tableIndex] = ref }}
          source={tableDesks['classic']}
          style={styles.TableBackground}
          fadeDuration={0}
          resizeMode={'contain'}
        />

        {blocks.renderBlocks()}

        <TableHandHistoryButton sharedComponents={sharedComponents} gameState={gameState} table={table}/>
        <TableChatButton sharedComponents={sharedComponents} gameState={gameState} table={table}/>

        {tests.renderButtons()}

      </View>

      {modals.renderModals()}

    </CustomImageBackground>
  )

})
