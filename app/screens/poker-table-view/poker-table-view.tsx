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
// - 14. Terminate/detach PokerTableView instance

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const navigation = useNavigation()
  const store = useStores()
  const { table } = props
  // const table = props.table ? props.table : store.PokerTables.activeTable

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

  useFocusEffect(useCallback(() => {
    store.PokerTables.setActiveTable(table)
  }, []))

  useEffect(() => {

    table.c.attachEventHandler((event, params) => {

      // FIXME: These two lines will show ALL inconsistencies in events
      // const time = Date.now() - params.timestamp
      // console.log(`Event [${table.id}/${params.timestamp}/${event}]: `, params)

      table.updateMain(event, params) // Update game table model state
      events.handleMain(event, params) // Update game table and start animation

    })

    return async () => {

      console.log('Unmounting PokerTableView')

      // When our game table screen unmounts, we should stop event handling ASAP,
      // before DOM stops being unavailable and this results in an exception.
      table.c.detachEventHandler()

      // When our game table screen unmounts, we should re-enable event queueing,
      // so that events get queued while we re-create game table DOM next time.
      // Note that initially events get queued after we create a fresh instance of
      // PokerTableView, for the same purpose.
      table.setQueueEvents(true)

      // When our game table screen unmounts, we should update game table model flags
      // to match screen initialization state. Game table socket and initialization
      // state remains intact, as well as socket connection.
      table.setPointsReady(false)
      table.setSpawnBlocks(false)
      table.setHideBlocker(false)

      // Tell server player is leaving, but only
      // if player is sitting at the game table.
      if (table.userSeated || table.userInGame) {
        // Note that table quit request is returning a corrupt JSON,
        // so we need to wrap this into a try/catch. Issue has been
        // reported to the backend team.
        try { await table.c.quit() } catch (err) {}
      }

      table.c.disconnect()

    }

  }, [])

  useEffect(() => {

    // Note that this handler triggers not only when we maximize the app,
    // but also when we open our game table. In both cases we connect our
    // socket if it's not yet connected.
    if (!store.isAppMinimized) {
      if (!table.connected && !table.initialized && table.spawnBlocks) {
        console.log('Connecting socket: ', table.roomId)
        table.connect()
      }
    }

  }, [store.isAppMinimized])

  useEffect(() => {

    (async () => {

      // 01 - Connecting game table socket
      if (!table.connected && !table.initialized) {

        console.log(table.roomId, ' - 01 - Connecting game table socket')

        await table.connect()

      }

      // 02 - Initializing game table
      else if (table.connected && !table.initialized) {

        console.log(table.roomId, ' - 02 - Initializing game table')

        await table.initialize()

      }

      // 03 - Initializing game points
      else if (table.connected && table.initialized && !table.pointsReady && !table.spawnBlocks) {

        console.log(table.roomId, ' - 03 - Initializing game points')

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

        console.log(table.roomId, ' - 04 - Rendering animation blocks')

        // Triggers a re-render during which animation blocks
        // will be rendered and inserted into the DOM.
        table.setSpawnBlocks(true)

      }

      // 05 - Everything's ready...
      else if (table.connected && table.initialized && table.pointsReady && table.spawnBlocks) {

        console.log(table.roomId, ' - 05 - Everything\'s ready')

        // Hide blocker and GO!
        table.setHideBlocker(true)

      }

    })()

  }, [table.connected, table.initialized, table.pointsReady, table.spawnBlocks])

  /*

  useEffect(() => {
    if (table.isTableReady && !table.shouldQueueEvents) {
      table.executeEventQueue()
    }
  }, [table.isTableReady, table.shouldQueueEvents])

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

  */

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
