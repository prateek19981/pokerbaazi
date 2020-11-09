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
const SHIFT_SEATS_DURATION = 500

// FIXME: Implement following EXPLICIT table lifecycle flow:
//
// - 01. Accepting tableId(s) as a parameter to PokerTableMain
// - 02. Create new PokerTableView model instances and add them to openTables
// - 03. Attach event listeneres to the connector instance
//   - 04. Connect game table socket -> setConnected(true)
//     - 05. Attach event listeneres to PokerTableView instance
//       - 06. Send game table init request -> setInitialized(true)
//         - 07. Create animation blocks -> setSpawnBlocks(true)
//           - 08. Execute queued table events (captured after init and before dom ready, no sounds, no animation)
//             - 09. Apply all event with sounds and animations in a loop
//           - 10. Enable queueing of events
//         - 11. Detach all animation blocks from the DOM (TBD)
//       - 12. Send table quit request
//     - 13. Detach event listeners from PokerTableView instance
//   - 14. Disconnect game table socket
// - 15. Detach event listeneres from the connector instance
// - 16. Terminate/detach PokerTableView instance

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { table } = props
  const navigation = useNavigation()
  const store = useStores()

  const points = useGamePoints(table)
  const modals = useGameModals(table)
  const blocks = useGameBlocks(table, points)
  const events = useGameEvents(table, points, blocks)
  const tests = useGameTests(table, points, modals)

  const handleHandHistory = useCallback(() => {
    store.PokerModals.setShowHandHistory(true)
  }, [])

  const handleChatSidebar = useCallback(() => {
    store.PokerModals.setShowChatSidebar(true)
  }, [])

  useEffect(() => {

    (async () => {

      // 01 - Connecting game table socket
      if (!table.connected && !table.initialized) {
        await table.connect()
      }

      // 02 - Initializing game table
      if (table.connected && !table.initialized) {
        await table.initialize()
      }

      // 03 - Initializing game points
      if (table.connected && table.initialized && !table.pointsReady && !table.spawnBlocks) {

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
      if (table.connected && table.initialized && table.pointsReady && !table.spawnBlocks) {

        // Triggers a re-render during which animation blocks
        // will be rendered and inserted into the DOM.
        table.setSpawnBlocks(true)

      }

      // 05 - Everything's ready...
      if (table.connected && table.initialized && table.pointsReady && table.spawnBlocks) {

        // Hide blocker and GO!
        table.setHideBlocker(true)

      }

    })()

  }, [table.connected, table.initialized, table.pointsReady, table.spawnBlocks])

  useEffect(() => {
    return () => {
      table.setSpawnBlocks(false)
      table.detachEventHandler()
    }
  }, [])

  useFocusEffect(() => {
    store.PokerTables.setActiveTable(table)
  })

  useEffect(() => {
    if (table.isTableReady && !table.shouldQueueEvents) {
      table.attachEventHandler(events.processTableEvent)
      table.executeEventQueue()
    } else {
      table.detachEventHandler()
    }
  }, [table.isTableReady, table.shouldQueueEvents])

  // FIXME: After maximizing or reconnection it should say 'Reconnecting'
  // FIXME: Should NOT forcefully disconnect socket after minimize

  useEffect(() => {
    if (!store.isAppMinimized) {
      if (!table.connected && !table.initialized && table.spawnBlocks) {
        table.connect()
      }
    } else {
      table.disconnect()
    }
  }, [store.isAppMinimized])

  useEffect(() => {
    if (table.isTableReady) {
      blocks.playerBadge.current && blocks.playerBadge.current.formatBalance(
        table.useBigBlindFormat,
        table.bigBlind,
      )
    }
  }, [table.isTableReady, table.useBigBlindFormat])

  useEffect(() => {
    if (table.isSeated && table.seatId >= 0) {
      points.shiftSeats && points.shiftSeats(table.seatId, 0, SHIFT_SEATS_DURATION)
    }
  }, [table.isSeated])

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'} />
        <View style={styles.Animations}>{blocks.renderBlocks()}</View>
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
