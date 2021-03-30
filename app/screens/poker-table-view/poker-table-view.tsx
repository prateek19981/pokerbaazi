import React, { useEffect, useMemo, useCallback, useRef } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { Device, images } from '@utils'
import { assets } from './poker-table-view.assets'
import { styles } from './poker-table-view.styles'
import { PokerTableViewProps } from './poker-table-view.props'
import { useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameBlocks } from './import/use-game-blocks'
import { useGameEvents } from './import/use-game-events'
import { useGameTests } from './import/use-game-tests'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { CustomImage, CustomImageRef, CustomImageBackground } from '@components'
import { TableTopUp } from './components/table-top-up/table-top-up'

const PERIMETER_POINTS_COUNT = 500

const tableDesks = {
  classic: images['image_desk_1'],
  modern: images['image_desk_2'],
  futuristic: images['image_desk_3'],
  retro: images['image_desk_4'],
  final: images['image_desk_final_table']
}
const tableBackgrounds = {
  classic: images['image_background_1'],
  modern: images['image_background_2'],
  futuristic: images['image_background_3'],
  retro: images['image_background_4'],
  final: images['image_background_final_table']
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { tableIndex, sharedComponents } = props
  const { handHistory, chat, buyIn, playerDetails, topUp } = sharedComponents

  const store = useStores()
  const navigation = useNavigation()
  const table = store.PokerTables.openTables[tableIndex]
  const gameState = useGameState(table.roomId)
  const prevRoomId = useRef<number>(null)

  const points = useGamePoints(table)
  const modals = useGameModals(table)
  const blocks = useGameBlocks(table, gameState, points, sharedComponents, tableIndex)
  const events = useGameEvents(table, points, blocks, modals, sharedComponents, tableIndex)
  const tests = useGameTests(table, points, modals)

  const deskRef = useRef<CustomImageRef>(null)
  const backgroundRef = useRef(null)

  const handleHandHistory = useCallback(() => {
    handHistory.current && handHistory.current.show(gameState)
  }, [])

  const handleChatSidebar = useCallback(() => {
    chat.current && chat.current.show(gameState)
  }, [])

  useFocusEffect(useCallback(() => {
    sharedComponents.tabs.current && sharedComponents.tabs.current.setHighlight(tableIndex, 0)
    store.PokerTables.setActiveTable(table)
  }, []))

  useEffect(() => {
    prevRoomId.current = table?.roomId
    console.log(Date.now(), 'PokerTableView - MOUNT')

    return async () => {

      console.log(Date.now(), 'PokerTableView - UNMOUNT')

      // Stop events so that timeout-enabled events terminate gracefully.
      // For example, we call setTimeout for playing time-is-out sound with a delay.
      // If we don't clearTimeout, the sound will still play. Even after table has
      // unmounted.
      events.stopEvents()

      // Hide animation blocks (user feedback first of all).
      blocks.hideBlocks()

      // When our game table screen unmounts, we should stop event handling ASAP,
      // before DOM stops being unavailable and this results in an exception.
      table.eventQueueManager.detachQueueHandler()
      table.c.detachEventHandler()

      // Resetting state from custom state management
      gameState.resetGameState(table.roomId)

      // Destroy if player left this table
      if (table.willDestroy)
        table.destroy()

      // IMPORTANT! We may not disconnect here, since unmount/mount cycle triggers
      // live reloads. Therefore, invalidating socket connection.
      // table.c.disconnect()

    }

  }, [])

  const handleEvent = (type: string, event: string, params: any) => {

    // REALTIME EVENTS FROM THE CONNECTOR
    // const time = Date.now() - params.timestamp
    // console.log(`Event [${table.id}/${time}/${event}]: `, JSON.stringify(params))

    // Update table model immediately, queue is for animations only.
    if (type === 'data') {

      // table.updateModel(event, params)
      gameState.updateGameState(table.roomId, event, params)

      // After handling tale-init, we're initialized.
      // Note that table-init is still in the queue
      // and will only execute in the end of table
      // initialization.
      if (event === 'table-init' && !table.initialized)
        table.setInitialized(true)

    } else if (type === 'animation') {

      if (event === 'table-init') {
        table.eventQueueManager.clearEventQueue() // Sometimes we have multiple table-init events because of transport error which might get added to event queue multiple times
      }

      // Ignore any events before table-init is received.
      if (event !== 'table-init' && !table.initialized)
        return

      // Reset event queue upon receiving table-reset
      if (event === 'table-reset') {
        table.eventQueueManager.clearEventQueue(false)
        table.eventQueueManager.emit('model', event, params)
        return

      } else if (event === 'table-shift-players') {
        table.eventQueueManager.clearEventQueue()
        const existingTable = store.PokerTables.openTables.find(table => table.roomId === params.roomId)
        table.replaceTable(params.roomId)
        if (existingTable) {
          store.PokerTables.exitTable(existingTable, false)
        }
        return
      }

      if (
        table.isEventQueueEnabled &&
        table.isReady &&
        !table.isActive &&
        !store.PokerTables.isTableExitInProgress &&
        !store.PokerTables.isJoinSimilarInProgress
      ) {
        table.eventQueueManager.executeEventQueue(true)
      }

      if (
        (!table.isReady ||
        (table.isEventQueueEnabled &&
        (!table.isActive || !table.blocksVisible || store.PokerTables.isTableExitInProgress || store.PokerTables.isJoinSimilarInProgress) &&
          params.timestamp))
      ) {
        // console.log(`RoomId: ${table.roomId} - ${event} - QUEUE`, table.isReady, table.isActive)
        table.eventQueueManager.addEventToQueue(event, params)
      } else {
        // console.log(`RoomId: ${table.roomId} - ${event} - PROCESS`, table.isReady, table.isActive)
        table.eventQueueManager.emit('model', event, params)
      }
    }
  }

  useEffect(() => {
    if (table?.roomId !== prevRoomId.current && prevRoomId.current !== null) {
      // Updating handler when the room id changes due to exiting or replacing a table

      events.stopEvents()

      // Hide animation blocks (user feedback first of all).
      blocks.hideBlocks()

      // When our game table screen unmounts, we should stop event handling ASAP,
      // before DOM stops being unavailable and this results in an exception.
      table.eventQueueManager.detachQueueHandler()
      table.c.detachEventHandler()
      prevRoomId.current = table?.roomId

      // Pass events from connector to event queue
      table.c.attachEventHandler(handleEvent)

      // Update game table and start animation
      table.eventQueueManager.attachQueueHandler(events.handleMain)

    }
  }, [table?.roomId])

  useEffect(() => {
    // Pass events from connector to event queue
    table.c.attachEventHandler(handleEvent)

    // Update game table and start animation
    table.eventQueueManager.attachQueueHandler(events.handleMain)

  }, [table.c])

  useEffect(() => {

    // Do nothing if minimized
    if (store.isAppMinimized)
      return

    (async () => {

      // 00 - If isReconnecting is false, do nothing
      if (table.isReconnecting) {

        console.log(Date.now(), 'PokerTableView - 00 - isReconnecting - do nothing, roomId: ', table.roomId)

      }

      // 01 - Connecting game table socket
      else if (!table.connected && !table.initialized) {

        console.log(Date.now(), 'PokerTableView - 01 - Connecting game table socket, roomId: ', table.roomId)

        await table.connect()

      }

      // 02 - Initializing game table
      else if (table.connected && !table.initialized) {

        console.log(Date.now(), 'PokerTableView - 02 - Initializing game table, roomId: ', table.roomId)

        await table.initialize()

      }

      // 03 - Initializing game points
      else if (table.connected && table.initialized && !table.pointsReady) {

        console.log(Date.now(), 'PokerTableView - 03 - Initializing game points, roomId: ', table.roomId)

        // Initialize points and blocks.
        points.initialize(gameState.state.gameNumberOfSeats, gameState.state.gameNumberOfCards, PERIMETER_POINTS_COUNT)

        // Set player seat rotation.
        // const shiftSeatId = ((table.userSeatId || table.userSeatId === 0) && table.userSeatId > -1) ? table.userSeatId : 0
        // points.shiftSeats(shiftSeatId, 0, 0)
        points.shiftSeats(0, 0)

        // Pre-animate every varibale with zero duration.
        // This helps to avoid delay before first animation.
        points.shiftPoint(0, points.timing[0])
        points.shiftPoint(0, points.winner[0])
        points.shiftPoint(0, points.winner[1])
        points.shiftPoint(0, points.winner[2])
        points.shiftPoint(0, points.dealer[0])
        points.shiftPoint(0, points.dealer[1])

        // Points are ready
        // Triggers a re-render during which animation blocks
        // will be rendered and mounted into the DOM.
        table.setPointsReady(true)

      }

      // 04 - Everything's ready...
      else if (table.connected && table.initialized && table.pointsReady && !table.blocksReady) {

        console.log(Date.now(), 'PokerTableView - 04 - Everything\'s ready, roomId: ', table.roomId)

        table.setHideBlocker(true)

      } else if (table.connected && table.initialized && table.pointsReady && table.blocksReady) {

        if (store.PokerTables.isTableExitInProgress || store.PokerTables.isJoinSimilarInProgress) {

          await blocks.hideBlocks()

        } else {

          await blocks.showBlocks()
          table.setBlocksVisible(true)
          table.eventQueueManager.executeEventQueue(false)

        }

      }
    })()

  }, [store.isAppMinimized, table.connected, table.initialized, table.pointsReady, table.blocksReady, store.PokerTables.isTableExitInProgress, store.PokerTables.isJoinSimilarInProgress])

  useEffect(() => {
    if (table.isReady && table.isActive) {
      table.eventQueueManager.executeEventQueue(false)
    }
  }, [table.isReady, table.isActive])

  useEffect(() => {
    if (table.isReady) table.eventQueueManager.executeInitEvent()
  }, [table.isReady])

  useEffect(() => {
    const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
    const finalTable = store.PokerTables.activeTable?.finalTable
    if (finalTable) {
      deskRef.current.setNativeProps({ source: tableDesks['final'] })
      backgroundRef.current.setNativeProps({ source: tableBackgrounds['final'] })
    } else if (currentTheme) {
      const { backgroundType, frontCardType, backCardType } = currentTheme

      // Updating Desk image
      deskRef.current.setNativeProps({ source: tableDesks[backgroundType] })

      // Updating Background image
      backgroundRef.current.setNativeProps({ source: tableBackgrounds[backgroundType] })

      // Updating table and deal cards front and back
      blocks.openCards.current && blocks.openCards.current.updateCards(frontCardType, backCardType)
      blocks.dealCards.current && blocks.dealCards.current.updateCards(frontCardType, backCardType)
    }
  }, [store.PokerTables.pokerTableSettings.currentTheme, store.PokerTables.activeTable?.finalTable])

  useEffect(() => {
    if (!store.PokerTables.isShowHandStrengthSelected) {
      blocks.handStrength.current && blocks.handStrength.current.hide()
    }
  }, [store.PokerTables.isShowHandStrengthSelected])

  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const { backgroundType } = currentTheme

  return (
    <CustomImageBackground
      imageRef={(ref) => { backgroundRef.current = ref }}
      source={tableBackgrounds[backgroundType || 'classic']}
      style={styles.Container}
    >
      <TableTopUp topUpRef={sharedComponents.topUp} table={table} gameState={gameState}/>
      <View style={styles.TableContainer}>
        <CustomImage
          ref={deskRef}
          source={tableDesks['classic']}
          style={styles.TableBackground}
          fadeDuration={0}
          resizeMode={'contain'}
        />
        {blocks.renderBlocks()}
        <TouchableOpacity style={styles.ButtonHand} onPress={handleHandHistory}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.ButtonChat} onPress={handleChatSidebar}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>
        {tests.renderButtons()}
      </View>
      {modals.renderModals()}
    </CustomImageBackground>
  )

})
