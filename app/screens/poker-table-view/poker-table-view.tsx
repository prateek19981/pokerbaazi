import React, { useEffect, useMemo, useCallback, useRef } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'
import { PokerTableViewProps } from './poker-table-view.props'

import { useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameBlocks } from './import/use-game-blocks'
import { useGameEvents } from './import/use-game-events'
import { useGameTests } from './import/use-game-tests'

const PERIMETER_POINTS_COUNT = 500

// FIXME: Implement following EXPLICIT table lifecycle flow:
//
// - 01. Accepting tableId(s) as a parameter to PokerTableMain
// - 02. Create new PokerTableView model instance(s) and add them to openTables
// - 03. Attach event listeneres to the connector instance
//   - 04. Connect game table socket -> setConnected(true)
//     - 05. Send game table init request -> setInitialized(true)
//       - 06. Create animation blocks -> setSpawnBlocks(true)
//         - 07. Execute queued table events (captured after init and before dom ready, no sounds, no animation)
//           - 08. Apply all event with sounds and animations [LOOP]
//         - 09. Enable queueing of events
//       - 10. Detach all animation blocks from the DOM (TBD)
//     - 11. Send table quit request
//   - 12. Disconnect game table socket
// - 13. Detach event listeneres from the connector instance
// - 14. Detach/destroy PokerTableView instance

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const navigation = useNavigation()
  const store = useStores()
  const { table } = props

  const points = useGamePoints(table)
  const modals = useGameModals(table)
  const blocks = useGameBlocks(table, points)
  const events = useGameEvents(table, points, blocks)
  const tests = useGameTests(table, points, modals)

  const handleHandHistory = useCallback(() => {
    store.PokerTables.setShowHandHistory(true)
  }, [])

  const handleChatSidebar = useCallback(() => {
    store.PokerTables.setShowChatSidebar(true)
  }, [])

  useFocusEffect(useCallback(() => {
    store.PokerTables.setActiveTable(table)
    store.PokerTables.openTables.forEach((openTable, index) => {
      table.setQueueEvents(openTable !== table)
    })
  }, []))

  useEffect(() => {

    console.log('PokerTableView - MOUNT')

    table.attachQueueHandler((type, params) => {

      // 2. QUEUED EVENTS FROM THE MODEL
      // const time = Date.now() - params.timestamp
      // console.log(`Event [${table.id}/${time}/${event}]: `, JSON.stringify(params))

      events.handleMain(type, params) // Update game table and start animation

    })

    table.c.attachEventHandler((type, params) => {

      // 1. REALTIME EVENTS FROM THE CONNECTOR
      // const time = Date.now() - params.timestamp
      // console.log(`Event [${table.id}/${time}/${event}]: `, JSON.stringify(params))

      // Ignore any events before table-init is received
      if (type !== 'table-init' && !table.initialized)
        return

      // Reset event queue upon receiving table-reset
      if (type === 'table-reset')
        table.clearEventQueue()

      // Update game table model state
      table.handleEvent(type, params)

      // After handling tale-init, we're all set!
      if (type === 'table-init' && !table.initialized)
        table.setInitialized(true)

    })

    return async () => {

      console.log('PokerTableView - UNMOUNT')

      // Stop events so that it terminates gracefully
      events.stopEvents()

      // Hide animation blocks (user feedback first of all)
      blocks.hideBlocks()

      // When our game table screen unmounts, we should stop event handling ASAP,
      // before DOM stops being unavailable and this results in an exception.
      table.c.detachEventHandler()
      table.detachQueueHandler()

      // IMPORTANT! We may not disconnect here, since unmount/mount cycle triggers
      // live reloads. Therefore, invalidating socket connection.
      // table.c.disconnect()

    }

  }, [])

  useEffect(() => {

    // Do nothing if minimized
    if (store.isAppMinimized)
      return

    (async () => {

      // 01 - Connecting game table socket
      if (!table.connected && !table.initialized) {

        console.log('PokerTableView - 01 - Connecting game table socket, roomId: ', table.roomId)

        await table.connect()

      }

      // 02 - Initializing game table
      else if (table.connected && !table.initialized) {

        console.log('PokerTableView - 02 - Initializing game table, roomId: ', table.roomId)

        await table.initialize()

      }

      // 03 - Initializing game points
      else if (table.connected && table.initialized && !table.pointsReady && !table.spawnBlocks) {

        console.log('PokerTableView - 03 - Initializing game points, roomId: ', table.roomId)

        // Initialize points and blocks.
        points.initialize(table.gameNumberOfSeats, table.gameNumberOfCards, PERIMETER_POINTS_COUNT)

        // Set player seat rotation.
        points.shiftSeats(table.seatId > -1 ? table.seatId : 0, 0, 0)

        // Pre-animate every varibale with zero duration.
        // This helps to avoid delay before first animation.
        points.shiftPoint(0, points.timing[0])
        points.shiftPoint(0, points.winner[0])
        points.shiftPoint(0, points.winner[1])
        points.shiftPoint(0, points.winner[2])
        points.shiftPoint(0, points.dealer[0])
        points.shiftPoint(0, points.dealer[1])

        // Points are ready
        table.setPointsReady(true)

      }

      // 04 - Rendering animation blocks
      else if (table.connected && table.initialized && table.pointsReady && !table.spawnBlocks) {

        console.log('PokerTableView - 04 - Rendering animation blocks, roomId: ', table.roomId)

        // Triggers a re-render during which animation blocks
        // will be rendered and inserted into the DOM.
        table.setSpawnBlocks(true)

      }

      // 05 - Everything's ready...
      else if (table.connected && table.initialized && table.pointsReady && table.spawnBlocks) {

        console.log('PokerTableView - 05 - Everything\'s ready, roomId: ', table.roomId)

        blocks.showBlocks()

        // Hide blocker and GO!
        table.setHideBlocker(true)
        table.setQueueEvents(false)
        table.setMuteSounds(false)
        table.executeEventQueue(false)

      }

    })()

  }, [store.isAppMinimized, table.connected, table.initialized, table.pointsReady, table.spawnBlocks])

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image
          style={styles.TableBackground}
          source={images.Desk}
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
      </View>
      {modals.renderModals()}
      {tests.renderButtons()}
    </View>
  )

})
