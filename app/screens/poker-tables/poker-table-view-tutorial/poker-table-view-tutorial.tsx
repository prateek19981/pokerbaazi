import React, { useEffect, useCallback, useRef, memo } from 'react'
import { AppState, AppStateStatus, StyleSheet, View } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { autorun } from 'mobx'

import { useStores } from '@models'

import { useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameBlocksTutorial } from './import/use-game-blocks-tutorial'
import { useGameEvents } from './import/use-game-events'
import { tableBackgrounds, tableDesks } from './assets'

import { PokerTableViewTutorialProps } from './poker-table-view-tutorial.props'
import { styles } from './poker-table-view-tutorial.styles'
import { Logger } from '@baazi-games/rn-services-logger'
import { TableCloseButton } from './components/table-close-button/table-close-button'
import { CustomImage, CustomPressable } from '@components'
import { LOBBY_ID, SEAT_SHIFT_PROGRESS } from '@constants'
import { TableNextButton } from './components/table-next-button/table-next-button'
import { TablePauseButton } from './components/table-pause-button/table-pause-button'
import { TablePrevButton } from './components/table-prev-button/table-prev-button'
import { PokerTableViewTutorial as PokerTableView } from '../../../models/poker-tables/poker-table-view-tutorial'

const PERIMETER_POINTS_COUNT = 100

export const PokerTableViewTutorial: React.FunctionComponent<PokerTableViewTutorialProps> = memo(
  (props) => {
    const { roomId, sharedComponents } = props
    const store = useStores()
    const table = store.PokerTables.openTables.find((table) => table.roomId === roomId) as PokerTableView

    const prevRoomId = useRef<number>(null)

    const points = useGamePoints(table?.id, table?.numberOfSeats || 6, table?.numberOfCards || 2, PERIMETER_POINTS_COUNT)
    const modals = useGameModals(table, sharedComponents)
    const blocks = useGameBlocksTutorial(table, points, modals, sharedComponents)
    const events = useGameEvents(table, points, blocks, modals, sharedComponents)
    // const tests = useGameTests(points, blocks, modals, table)
    const appStateRef = useRef(AppState.currentState)
    const appMinimizeTime = useRef(null)
    const appMaximizeTime = useRef(null)
    const isEventSent = useRef(false)

    const handleEvent = useCallback((type: string, event: string, params: any) => {
      const gameState = table?.c?.gameState
      // Update table model immediately, queue is for animations only.
      if (type === 'data') {
        // table.updateModel(event, params)
        gameState?.updateGameState(event, params)
      } else if (type === 'animation') {
        if (event === 'table-init') {
          table.eventQueueManager.clearEventQueue() // Sometimes we have multiple table-init events because of transport error which might get added to event-queue multiple times
        }

        // After handling tale-init, we're initialized.
        // Note that table-init is still in the queue
        // and will only execute in the end of table
        // initialization.
        if (event === 'table-init' && !table.initialized) {
          // hiding the placeholders in case of tutorial
          modals.tableTutorialAnimations?.current.hidePlaceholders()
          modals.narratorText?.current?.show()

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
          table.eventQueueManager.executeEventQueue(true)
        }

        // Case - When game started event comes after Table is Ready and before executing Event queue
        // this causes invisible player issue, so adding events table-zoom-players-show and table-hide-finding-opponents
        // in event queue if event queue is not executed
        if (
          // (!table.isReady ||
          // (table.lobbyId === 11 && table.eventQueueManager.checkInitEvent() && (event === "table-zoom-players-show" || event === "table-hide-finding-opponents")) ||
          // (!table.isActive || !table.blocksVisible || store.PokerTables.isJoinSimilarInProgress) && params.timestamp)
          !table.isReady ||
          (table.isAnimationShiftSeats && event !== 'table-player-show') ||
          (table.newGameEngine &&
            table.eventQueueManager.checkInitEvent() &&
            (event === 'table-zoom-players-show' || event === 'table-hide-finding-opponents'))
        ) {
          table.eventQueueManager.addEventToQueue(event, params)
        } else {
          table.eventQueueManager.emit('model', event, params)
        }
      }
    }, [])

    useFocusEffect(
      useCallback(() => {
        if (table) {
          table.c?.gameState?.setState({ isTableActive: true })

          if (table.isReady) {
            table.eventQueueManager.executeEventQueue(false)
          }
        }
      }, [])
    )

    const appStateHandler = (nextAppState: AppStateStatus) => {
      const appState = appStateRef.current
      if (appState !== 'active' && nextAppState === 'active' && table.connected) {
        // MAXIMIZE
        // Firing dummy table-connect to clear open cards
        appMaximizeTime.current = Date.now()
      } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') {
        // MINIMIZE
        appMinimizeTime.current = Date.now()
      }

      if (appMaximizeTime.current - appMinimizeTime.current > 5000) {
        const appState = appStateRef.current
        if (appState !== 'active' && nextAppState === 'active' && table.connected) {
          // MAXIMIZE
          // Firing dummy table-connect to clear open cards
          table.setInitialized(false)
          table.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
        }
      }
      appStateRef.current = nextAppState
    }

    useEffect(() => {
      let appStateListener
      if (table.newGameEngine && !table.isZoom && !table.isTutorial) {
        appStateListener = AppState.addEventListener('change', appStateHandler)
      }

      prevRoomId.current = table?.roomId

      table.setPointsReady(true)

      Logger.log('PokerTableViewTutorial - MOUNT')

      const disposer1 = autorun(() => {
        (async (_) => {
          if (store.isAppMinimized) {
          }

          // 00 - If isReconnecting is false, do nothing
          else if (table.isReconnecting) {
            // table.newGameEngine && store.isNgeMainLobbyConnected && table.connect()

            Logger.log(`PokerTableViewTutorial - 00 - isReconnecting - do nothing, roomId: ${table.roomId}`)
          }

          // 01 - Connecting game table socket
          else if (!table.connected && !table.initialized) {
            Logger.log(`PokerTableViewTutorial - 01 - Connecting game table socket, roomId: ${table.roomId}`)

            await table.connect()
          }

          // 02 - Initializing game table
          else if (table.connected && !table.initialized) {
            Logger.log(`PokerTableViewTutorial - 02 - Initializing game table, roomId:  ${table.roomId}`)

            await table.initialize()
          } else if (table.connected && table.initialized && table.blocksReady && !table.hideBlocker) {
            Logger.log(`PokerTableViewTutorial - 03 - Everything's ready, roomId:  ${table.roomId}`)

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
          } else if (table.connected && table.initialized && table.blocksReady && table.hideBlocker && !table.tutorialStarted) {
            Logger.log(`PokerTableViewTutorial - 04 - Blocker is hidden, roomId:  ${table.roomId}`)

            table.eventQueueManager.executeInitEvent()

            if (!isEventSent.current) {
              isEventSent.current = true
            }

            if (table.lobbyId === LOBBY_ID.TUTORIAL) {
              table.setShowScreenBlocker(false)
              await table.startTutorial()
            }
          }
        })(
          `${table.connected}, ${table.initialized}, ${table.blocksReady}, ${table.hideBlocker}, ${store.PokerTables.isJoinSimilarInProgress}, ${store.isAppMinimized}`
        )
      })

      const disposer2 = autorun(() => {
        ((_) => {
          if (table?.roomId !== prevRoomId.current && prevRoomId.current !== null) {
            // Updating handler when the room id changes due to exiting or replacing a table
            prevRoomId.current = table?.roomId

            // Hide animation blocks (user feedback first).
            // blocks.hideBlocks().then(() => {})

            Logger.log('Detaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
            // When our game table screen unmounts, we should stop event handling ASAP,
            // before DOM stops being unavailable and this results in an exception.
            table.eventQueueManager.detachQueueHandler()
            table.c.detachEventHandler()

            // Pass events from connector to event queue
            table.c.attachEventHandler(handleEvent)

            Logger.log('Attaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
            // Update game table and start animation
            table.eventQueueManager.attachQueueHandler(events.handleMain)
          }
        })(`${table?.roomId}`)
      })

      const disposer3 = autorun(() => {
        ((_) => {
          if (table.c) {
            // This is to make sure we have updated handleMain registered by attachQueueHandler
            Logger.log('Detaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
            table.eventQueueManager.detachQueueHandler()
            table.c.detachEventHandler()

            // Pass events from connector to event queue
            table.c.attachEventHandler(handleEvent)

            Logger.log('Attaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
            // Update game table and start animation
            table.eventQueueManager.attachQueueHandler(events.handleMain)
          }
        })(`${table.c}`)
      })

      const disposer4 = autorun(() => {
        ((_) => {
          if (table.isReady && table.c?.gameState?.isTableActive && table.isAnimationShiftSeatsFinished) {
            table.eventQueueManager.executeEventQueue(false)

            if (table.isAnimationShiftSeatsFinished) {
              table.setShiftSeats(SEAT_SHIFT_PROGRESS.DEFAULT)
            }
          }
        })(`${table.isAnimationShiftSeatsFinished}`)
      })

      return () => {
        Logger.log('PokerTableViewTutorial - UNMOUNT')
        appStateListener?.remove()

        // Dispose autorun listeners
        disposer1()
        disposer2()
        disposer3()
        disposer4()

        // Hide animation blocks (user feedback first).
        blocks.hideBlocks()

        Logger.log('Detaching Event Listener - use game events', table?.serverAddress, table?.roomId, table?.uniquePlayerId)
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

    return (
      <View style={styles.Container}>
        <CustomImage
          ref={(ref) => {
            sharedComponents.background.current[roomId] = ref
          }}
          source={tableBackgrounds.classic}
          style={StyleSheet.absoluteFill}
        />

        <TableCloseButton modals={modals} />
        <TablePrevButton table={table} />
        <TableNextButton table={table} />
        <TablePauseButton table={table} />

        <CustomPressable animated={false} style={styles.TableContainer}>
          <CustomImage
            ref={(ref) => {
              sharedComponents.desk.current[roomId] = ref
            }}
            source={tableDesks.classic}
            style={styles.TableBackground}
            contentFit={'contain'}
          />

          {blocks.renderBlocks()}
        </CustomPressable>

        {modals.renderModals()}
      </View>
    )
  },
  () => false
)

PokerTableViewTutorial.displayName = 'PokerTableViewTutorial'
