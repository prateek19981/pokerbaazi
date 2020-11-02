import React, { useEffect, useMemo, useCallback, useRef } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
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
const DEBUG_USING_TESTS = false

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
    store.PokerModals.setShowChatDrawer(true)
  }, [])

  useEffect(() => {

    if (!table.isConnected && !table.isInitialized && !table.isDomReady) {

    }

    if (table.isConnected && !table.isInitialized && !table.isDomReady) {

    }

    if (table.isConnected && table.isInitialized && !table.isDomReady) {

      // Initialize points and blocks.
      points.initialize(table.roomSpecs.numberOfSeats, table.roomSpecs.numberOfCards, PERIMETER_POINTS_COUNT)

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

      // Table is ready!
      table.setDomReady(true)

    }
  }, [table.isConnected, table.isInitialized, table.isDomReady])

  useEffect(() => {
    const onFocus = () => store.PokerTables.setActiveTable(table)
    navigation.addListener('focus', onFocus)

    return () => {
      table.setDomReady(false)
      table.cleanEventHandler()
      navigation.removeListener('focus', onFocus)
    }
  }, [])

  useEffect(() => {
    if (table.isTableReady && !table.shouldQueueEvents) {
      // requestAnimationFrame(() => table.executeEventQueue())
      table.attachEventHandler(events.processTableEvent)
      table.executeEventQueue()
    } else {
      table.cleanEventHandler()
    }
  }, [table.isTableReady, table.shouldQueueEvents])

  useEffect(() => {
    table.roomId && table.initialize()
  }, [table.roomId])

  useEffect(() => {
    // Maximized
    if (!store.isAppMinimized) {
      console.log('Maximized: ', table.roomId)
      if (!table.isConnected && !table.isInitialized && table.isDomReady) {
        console.log('Calling table.reInitialize()...')
        table.reInitialize()
      }
    } else {
      console.log('Minimized: ', table.roomId)
      table.connector.closeSocket()
      table.setConnected(false)
      table.setInitialized(false)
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
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'}/>
        <View style={styles.Animations}>
          {blocks.renderBlocks()}
          {DEBUG_USING_TESTS && points.renderTestPoints()}
        </View>
        <TouchableOpacity style={styles.ButtonHand} onPress={handleHandHistory}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>
        <TouchableOpacity style={styles.ButtonChat} onPress={handleChatSidebar}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>
      </View>
      {modals.renderModals()}
      {DEBUG_USING_TESTS && tests.renderButtons()}
    </View>
  )
})
