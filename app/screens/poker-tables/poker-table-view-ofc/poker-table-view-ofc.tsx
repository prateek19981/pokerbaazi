import React, { useCallback, useEffect, useRef } from 'react'
import { AppState, AppStateStatus, GestureResponderEvent } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { autorun } from 'mobx'

import { CustomImageBackground, CustomPressable, ScreenBlockerNew } from '@components'
import { SEAT_SHIFT_PROGRESS } from '@constants'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors } from '@theme'
import { getImage } from '@assets'
import { Logger } from '@services'
import { Device } from '@utils'

import { PokerTableViewOFC as PokerTableView } from '../../../models/poker-tables/poker-table-view-ofc'
import { ScreenBlockerType } from '../../../components/screen-blocker/screen-blocker.props'

import { HandHistoryButtonOFC, RewardsButtonOFC, RulesInfoButtonOFC } from './components'
import { ChatButtonOFC } from './components/chat-button-ofc/chat-button-ofc'
import { useGameTests } from './import/use-game-tests'
import { useGameBlocks } from './import/use-game-blocks'
import { useGameEvents } from './import/use-game-events'
import { useGameModals } from './import/use-game-modals'
import { useGamePoints } from './import/use-game-points'

import { PokerTableViewOFCProps } from './poker-table-view-ofc.props'
import { styles } from './poker-table-view-ofc.styles'

const APP_MINIMISE_TIME = 5000

const TableDebugButtons = ({ points, blocks, modals, table }) => {
  const store = useStores()
  const tests = useGameTests(points, blocks, modals, table)
  if (store.DebuggerStore.gameTableDebugEnabled) {
    return tests.renderButtons()
  }
  return null
}

export const PokerTableViewOFC: React.FunctionComponent<PokerTableViewOFCProps> = observer(props => {

  const { tableIndex, sharedComponents, hideAllModals } = props
  const store = useStores()
  const table: PokerTableView = store.PokerTables.openTables[tableIndex]

  const points = useGamePoints(table.numberOfSeats || 3)

  const modals = useGameModals(table, sharedComponents)

  const blocks = useGameBlocks(table, points, modals, sharedComponents)
  const events = useGameEvents(table, points, blocks, modals, sharedComponents)
  const navigation = useNavigation()

  const prevRoomId = useRef<number>(null)
  const appStateRef = useRef(AppState.currentState)
  const appMinimizeTime = useRef(null)
  const appMaximizeTime = useRef(null)
  const blockerRef = useRef<ScreenBlockerType>(null)

  useFocusEffect(useCallback(() => {
    store.PokerTables.setActiveTable(table)
  }, []))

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
    if (appState !== 'active' && nextAppState === 'active' && table.connected) { // MAXIMIZE
      // Firing dummy table-connect to clear open cards
      appMaximizeTime.current = Date.now()
    } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') { // MINIMIZE
      appMinimizeTime.current = Date.now()
    }

    if (appMaximizeTime.current - appMinimizeTime.current > APP_MINIMISE_TIME) {
      const appState = appStateRef.current
      if (appState !== 'active' && nextAppState === 'active' && table.connected) { // MAXIMIZE
        // Firing dummy table-connect to clear open cards
        table.setShouldShiftSeats(false)
        table.setInitialized(false)
        table.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
      }
    }
    appStateRef.current = nextAppState
  }

  useEffect(() => {
    const appStateListener = AppState.addEventListener('change', appStateHandler)

    prevRoomId.current = table?.roomId

    table.setPointsReady(true)

    Logger.log(`PokerTableViewOFC - MOUNT`)

    const disposer1 = autorun(() => {

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      (async (_) => {

        // Added setTimeout so that we navigate first and then render the blocks
        // if (table.connected) {
        //   setTimeout(() => {
        //     blocks.setAreBlocksVisible(true)
        //   }, 100)
        // }

        if (store.isAppMinimized) {}

        // 00 - If isReconnecting is false, do nothing
        else if (table.isReconnecting) {
          // table.newGameEngine && store.isSfsLobbyConnected && table.connect()

          Logger.log(`PokerTableViewOFC - 00 - isReconnecting - do nothing, roomId: ${table.roomId}`)

        }

        // 01 - Connecting game table socket
        else if (!table.connected && !table.initialized) {

          Logger.log(`PokerTableViewOFC - 01 - Connecting game table socket, roomId: ${table.roomId}`)

          await table.connect()

        }

        // 02 - Initializing game table
        else if (table.connected && !table.initialized) {

          Logger.log(`PokerTableViewOFC - 02 - Initializing game table, roomId:  ${table.roomId}`)

          await table.initialize()

        } else if (table.connected && table.initialized && table.blocksReady && !table.hideBlocker) {

          Logger.log(`PokerTableViewOFC - 03 - Everything's ready, roomId:  ${table.roomId}`)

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

          Logger.log(`PokerTableViewOFC - 04 - Blocker is hidden, roomId:  ${table.roomId}`)

          table.eventQueueManager.executeInitEvent()
        }

      })(`${table.connected}, ${table.initialized}, ${table.blocksReady}, ${table.hideBlocker}, ${store.PokerTables.isJoinSimilarInProgress}, ${store.isAppMinimized}`)

    })

    const disposer2 = autorun(() => {

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      (async (_) => {

        if (table?.roomId !== prevRoomId.current && prevRoomId.current !== null) {

          // Updating handler when the room id changes due to exiting or replacing a table
          prevRoomId.current = table?.roomId

          // Hide animation blocks (user feedback first).
          // blocks.hideBlocks().then(() => {})

          Logger.error('Detaching Event Listener - use game events', table?.roomId)
          // When our game table screen unmounts, we should stop event handling ASAP,
          // before DOM stops being unavailable and this results in an exception.
          table.eventQueueManager.detachQueueHandler()
          table.connector.detachEventHandler()

          // Pass events from connector to event queue
          table.connector.attachEventHandler(handleEvent)

          Logger.error('Attaching Event Listener - use game events', table?.roomId)
          // Update game table and start animation
          table.eventQueueManager.attachQueueHandler(events.handleMain)
        }

      })(`${table?.roomId}`)

    })

    const disposer3 = autorun(() => {

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      (async (_) => {

        if (table.c) {

          // This is to make sure we have updated handleMain registered by attachQueueHandler
          Logger.error('Detaching Event Listener - use game events', table?.roomId)
          table.eventQueueManager.detachQueueHandler()
          table.connector.detachEventHandler()

          // Pass events from connector to event queue
          table.connector.attachEventHandler(handleEvent)

          Logger.error('Attaching Event Listener - use game events', table?.roomId)
          // Update game table and start animation
          table.eventQueueManager.attachQueueHandler(events.handleMain)

        }

      })(`${table.connector}`)

    })

    const disposer4 = autorun(() => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      ((_) => {
        if (
          table.isReady &&
          table.c?.gameState?.isTableActive &&
          table.isAnimationShiftSeatsFinished
        ) {
          table.eventQueueManager.executeEventQueue(false)

          if (table.isAnimationShiftSeatsFinished) {
            table.setShiftSeats(SEAT_SHIFT_PROGRESS.DEFAULT)
          }
        }
      })(`${table.isAnimationShiftSeatsFinished}`)
    })

    return () => {

      Logger.log(`PokerTableViewOFC - UNMOUNT`)
      appStateListener?.remove()

      // Dispose autorun listeners
      disposer1()
      disposer2()
      disposer3()
      disposer4()

      blocks.hideBlocks()

      Logger.error('Detaching Event Listener - use game events', table?.roomId)
      // When our game table screen unmounts, we should stop event handling ASAP,
      // before DOM stops being unavailable and this results in an exception.
      table?.eventQueueManager.detachQueueHandler()
      table?.connector?.detachEventHandler()

      // To prevent crash in this case - if user is paying on table and exits app using android back button (all screens are unmounted)
      // initialized is set to false for the above case
      table?.setPointsReady(false)
      table?.setInitialized(false)

      // Hide blocker
      table?.setHideBlocker(false)

      // Destroy if player left this table
      if (table?.willDestroy) {

        // Resetting gameState from custom gameState management
        // table.c?.gameState?.resetGameState(table.roomId)

        // Destroy table data on JS/UI threads
        // points.destroy(table.roomId)

        // Destroy detached table model
        table.destroy()

      }

      // IMPORTANT! We may not disconnect here, since unmount/mount cycle triggers
      // live reloads. Therefore, invalidating socket connection.
      // table.connector.disconnect()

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

  const handleScreenPress = useCallback((event: GestureResponderEvent) => {

    const cardHeight = 70 * Device.tableScale
    const cardWidth = 50 * Device.tableScale
    const y = event.nativeEvent.pageY - Device.screenHeight / 2
    const x = event.nativeEvent.pageX - Device.screenWidth / 2
    const rect = { x: points.bottomCardCells[0][0].x - cardWidth / 2, y: points.bottomCardCells[0][0].y - cardHeight / 2 }

    // if tap is not inside bottom cell then reset tapped cards
    if (y < rect.y || (!table.isFantasyHand && (x < rect.x || x > rect.x + 5 * cardWidth || y > rect.y + cardHeight))) {
      blocks.cards.current.resetTappedCards()
    }

    blocks.cardTracker.current?.hide()

  }, [table?.roomId])

  const handleEvent = (type: string, event: string, params: any) => {
    if (type === 'data') {
      if (event === 'open' && !table.initialized) {
        table.setInitialized(true)
      }
    } else {
      table.eventQueueManager.emit('model', event, params)
    }
  }

  const onBlockerTimeout = useRef(() => {
    blockerRef.current?.showButton()
  }).current

  const onBlockerButtonPress = useRef(() => {
    store.PokerTables?.clearNotReadyTables()
    blockerRef.current?.hideButton()
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  }).current

  return (
    <CustomImageBackground
      imageRef={(ref) => { sharedComponents.background.current[tableIndex] = ref }}
      source={getImage('background_ofc_1')}
      style={styles.Container}
    >
      <CustomPressable style={styles.TableContainer} animated={false} onPress={handleScreenPress}>
        <ChatButtonOFC sharedComponents={sharedComponents} table={table} />
        <RewardsButtonOFC sharedComponents={sharedComponents} table={table} />
        <RulesInfoButtonOFC sharedComponents={sharedComponents} table={table} />
        <HandHistoryButtonOFC sharedComponents={sharedComponents} table={table} />
        {blocks.renderBlocks()}
        {Device.isDebug ? <TableDebugButtons table={table} points={points} blocks={blocks} modals={modals} /> : null}
      </CustomPressable>
      {modals.renderModals()}

      <ScreenBlockerNew
        ref={blockerRef}
        onOpen={hideAllModals}
        timeout={15000}
        onTimeout={onBlockerTimeout}
        buttonText={translate('pokerTable.retry')}
        onButtonPress={onBlockerButtonPress}
        backgroundColor={colors.palette.black00D9}
      />
    </CustomImageBackground>
  )
})
