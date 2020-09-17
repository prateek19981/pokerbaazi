import React, { useCallback, useEffect, useRef } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'

import { useGameModals } from './import/use-game-modals'
import { useGamePoints } from './import/use-game-points'
import { useGameTests } from './import/use-game-tests'

import {
  BlockDealCards,
  BlockDealer,
  BlockMoveChips,
  BlockOpenCards,
  BlockPlayerBadge,
  BlockPlayerImage,
  BlockTiming,
  BlockWinner,
} from './blocks'
import { AudioPlayer } from '@utils'
import { useGameEvents } from './import/use-game-events'

export interface PokerTableViewProps {
  tableTabIndex: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {
  const { tableTabIndex } = props

  const blocks = {
    dealCards: useRef(null),
    moveChips: useRef(null),
    openCards: useRef(null),
    playerImage: useRef(null),
    playerBadge: useRef(null),
    timing: useRef(null),
    winner: useRef(null),
    dealer: useRef(null),
  }

  const store = useStores()
  const table = store.PokerTableMain.getTable(tableTabIndex)
  const {
    roomId, isConnected, isInitialized, isDomReady, isTableReady,
    roomSpecs, isSeated, seatId, numberOfSeats, numberOfCards
  } = table || {}

  const points = useGamePoints(isDomReady, tableTabIndex)
  const modals = useGameModals(isDomReady, tableTabIndex)
  const tests = useGameTests(table, points, modals)
  const onTableEvent = useGameEvents(blocks, points, table)
  // const testsCase = useGameTestCase()

  useFocusEffect(() => {
    store.PokerTableMain.setActiveTable(store.PokerTableMain.getTable(tableTabIndex))
    table.setShouldQueueEvents(false)
  })

  useEffect(() => {
    // console.log('TESTING: ', table.isConnected, table.isInitialized, table.isDomReady)

    if (table.isConnected && table.isInitialized && !table.isDomReady) {
      // Debug table connection and game events.
      // .log('Table: ', JSON.stringify(table.roomSpecs))

      // Initialize points and blocks.
      points.initialize(table.roomSpecs.numberOfSeats, 500)

      // Pre-animate every varibale with zero duration.
      // This helps to avoid delay before first animation.
      points.shiftSeats(0, 0, 0)
      points.shiftPoint(0, points.timing[0])
      points.shiftPoint(0, points.winner[0])
      points.shiftPoint(0, points.winner[1])
      points.shiftPoint(0, points.winner[2])
      points.shiftPoint(0, points.dealer[0])
      points.shiftPoint(0, points.dealer[1])

      table.attachEventHandler(onTableEvent)
      table.setDomReady(true)
      // testsCase.addCallBack(onTableEvent)
    }
    return () => {
      // table.setDomReady(false)
      // table.cleanEventHandler()
    }
  }, [table.isConnected, table.isInitialized, table.isDomReady]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isTableReady) {
      requestAnimationFrame(() => table.executeEventQueue())
    }
  }, [isTableReady]) // eslint-disable-line react-hooks/exhaustive-deps

  const onPlayerImagePress = seatIdPressed => {
    if (seatIdPressed === seatId) {
      store.PokerModals.setShowOpponentModal({
        tableId: table.roomId + '',
        isOpponent: false,
        isVisible: true,
        seatId,
      })
    } else {
      const seatInfo = Object.values(table.getSeatInfoDataList).find((user: any) => user.seatId === seatIdPressed)
      if (!seatInfo) {
        if (!isSeated) {
          store.PokerModals.setShowBuyIn({
            tableId: roomId,
            isVisible: true,
            seatId,
          })
        }
      } else {
        store.PokerModals.setShowOpponentModal({
          tableId: roomId + '',
          isOpponent: true,
          isVisible: true,
          playerInfo: seatInfo,
          seatId,
        })
      }
    }
  }

  useEffect(() => {
    if (isConnected && isInitialized && !isDomReady) {
      // Debug table connection and game events.
      // console.log('Table: ', JSON.stringify(roomSpecs))
      // console.log('TESTING: ', isConnected, isInitialized, isDomReady)

      // Initialize points and blocks.
      points.initialize(roomSpecs.numberOfSeats, 500)
      // Pre-animate every varibale with zero duration.
      // This helps to avoid delay before first animation.
      points.shiftSeats(0, 0, 0)
      points.shiftPoint(0, points.timing[0])
      points.shiftPoint(0, points.winner[0])
      points.shiftPoint(0, points.winner[1])
      points.shiftPoint(0, points.winner[2])
      points.shiftPoint(0, points.dealer[0])
      points.shiftPoint(0, points.dealer[1])

      table.setDomReady(true)
      table.attachEventHandler(onTableEvent)
      // testsCase.addCallBack(onTableEvent)
    }
  }, [isConnected, isInitialized, isDomReady])

  useEffect(() => {
    if (isTableReady) {
      requestAnimationFrame(() => table.executeEventQueue())
    }
  }, [isTableReady])

  useEffect(() => {
    if (roomId && !isInitialized) {
      table.initializeGameTable()
    }
  }, [roomId])

  useEffect(
    () => {
      if (isSeated && seatId >= 0) {
        points.shiftSeats && points.shiftSeats(seatId, 0, 500)
      }
    },
    [isSeated])

  useEffect(() => {
    return () => {
      table.setDomReady(false)
      table.cleanEventHandler()
    }
  }, [])

  const renderGameBlocks = useCallback(() => {
    return (
      <>
        <BlockMoveChips ref={blocks.moveChips} points={points} />
        <BlockOpenCards ref={blocks.openCards} />
        <BlockWinner ref={blocks.winner} points={points} />
        <BlockPlayerImage ref={blocks.playerImage} points={points} onPress={onPlayerImagePress} />
        <BlockTiming ref={blocks.timing} points={points} />
        <BlockPlayerBadge ref={blocks.playerBadge} points={points} />
        <BlockDealCards
          ref={blocks.dealCards}
          points={points}
          numberOfSeats={numberOfSeats || 8}
          numberOfCards={numberOfCards || 2}
        />
        <BlockDealer ref={blocks.dealer} points={points} />
      </>
    )
  }, [isTableReady]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'} />

        <View style={styles.Animations}>
          {isTableReady && renderGameBlocks()}
          {/* {isTableReady && points.renderTestPoints()} */}
        </View>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => {}}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>
      </View>

      {/* {isTableReady && tests.renderButtons()} */}
      {/* {isTableReady && testsCase.renderButtons()} */}

      {isTableReady && modals.renderModals()}
    </View>
  )
})
