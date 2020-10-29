import React, { useEffect, useMemo, useCallback, useRef } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'

import { useGameEvents } from './import/use-game-events'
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
import { BlockChatBubble } from './blocks/block-chat-bubble/block-chat-bubble'
import { BlockEmoji } from './blocks/block-emoji/block-emoji'
import { PokerModalHandHistory } from '..'

const PERIMETER_POINTS_COUNT = 500

const SHIFT_SEATS_DURATION = 500

export interface PokerTableViewProps {
  // tableTabIndex: number
  table: any
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {
  // const { tableTabIndex } = props
  const { table } = props

  const blocks = {
    dealCards: useRef(null),
    moveChips: useRef(null),
    openCards: useRef(null),
    playerImage: useRef(null),
    playerBadge: useRef(null),
    timing: useRef(null),
    winner: useRef(null),
    dealer: useRef(null),
    chatBubble: useRef(null),
    emoji: useRef(null)
  }

  const store = useStores()
  // const table = store.PokerTables.getTable(tableTabIndex)
  const {
    roomId,
    isConnected,
    isInitialized,
    isDomReady,
    isTableReady,
    roomSpecs,
    isSeated,
    seatId,
    shouldQueueEvents,
  } = table || {}

  const points = useGamePoints(table, isDomReady)
  const modals = useGameModals(table, isDomReady)
  const tests = useGameTests(table, points, modals)

  const onTableEvent = useGameEvents(table, blocks, points)
  const isBBFormat = store.PokerModals.getPokerTableSettings.isBBFormat

  const onPlayerImagePress = useCallback(seatIdPressed => {

    if (seatIdPressed === table.seatId) {
      const seatInfo = Object.values(table.seatInfoDataList).find((user: any) => user.seatId === seatIdPressed)
      store.PokerModals.setShowOpponentModal({
        tableId: table.roomId + '',
        isOpponent: false,
        isVisible: true,
        playerInfo: seatInfo,
        seatId: seatIdPressed,
      })
    } else {
      const seatInfo = Object.values(table.seatInfoDataList).find((user: any) => user.seatId === seatIdPressed)
      if (!seatInfo) {
        if (!isSeated) {

          if (table.lobbyId === 1) {
            store.PokerModals.setShowBuyIn({
              tableId: roomId,
              isVisible: true,
              seatId: seatIdPressed,
            })
          }
        }
      } else {
        store.PokerModals.setShowOpponentModal({
          tableId: roomId,
          isOpponent: true,
          isVisible: true,
          playerInfo: seatInfo,
          seatId: seatIdPressed,
        })
      }
    }
  }, [table.seatInfoDataList])

  useEffect(() => {
    return () => {
      table.setDomReady(false)
      table.cleanEventHandler()
    }
  }, [])

  useEffect(() => {
    roomId && table.initialize()
  }, [roomId])

  useEffect(() => {
    if (isTableReady) {
      blocks.playerBadge.current && blocks.playerBadge.current.formatBalance(isBBFormat, table.bigBlind)
    }
  }, [isBBFormat, isTableReady])

  useEffect(() => {
    if (isConnected && isInitialized && !isDomReady) {

      // Initialize points and blocks.
      points.initialize(roomSpecs.numberOfSeats, roomSpecs.numberOfCards, PERIMETER_POINTS_COUNT)

      // Set player seat rotation.
      points.shiftSeats(seatId > -1 ? seatId : 0, 0, 0)

      // Pre-animate every varibale with zero duration.
      // This helps to avoid delay before first animation.
      points.shiftPoint(0, points.timing[0])
      points.shiftPoint(0, points.winner[0])
      points.shiftPoint(0, points.winner[1])
      points.shiftPoint(0, points.winner[2])
      points.shiftPoint(0, points.dealer[0])
      points.shiftPoint(0, points.dealer[1])

      table.setDomReady(true)

      // testsCase.addCallBack(onTableEvent)
    }
  }, [isConnected, isInitialized, isDomReady])

  useEffect(() => {
    if (isTableReady && !shouldQueueEvents) {
      // requestAnimationFrame(() => table.executeEventQueue())
      table.attachEventHandler(onTableEvent)
      table.executeEventQueue()
    } else {
      table.cleanEventHandler()
    }
  }, [isTableReady, shouldQueueEvents])

  useEffect(() => {
    if (isSeated && seatId >= 0) {
      points.shiftSeats && points.shiftSeats(seatId, 0, SHIFT_SEATS_DURATION)
    }
  }, [isSeated])

  useFocusEffect(() => {
    store.PokerTables.setActiveTable(table)
    table.setShouldQueueEvents(false)
  })

  const triggerHandHistoryModal = () => {
    store.PokerModals.setShowHandHistory(true)
  }
  const animations = useMemo(() => {
    return (
      isTableReady && (
        <>
          <BlockMoveChips ref={blocks.moveChips} points={points}/>
          <BlockOpenCards ref={blocks.openCards}/>
          <BlockWinner ref={blocks.winner} points={points}/>
          <BlockPlayerImage ref={blocks.playerImage} points={points} onPress={onPlayerImagePress}/>
          <BlockTiming ref={blocks.timing} points={points}/>
          <BlockPlayerBadge ref={blocks.playerBadge} points={points} onPress={onPlayerImagePress}/>
          <BlockDealCards ref={blocks.dealCards} points={points}/>
          <BlockDealer ref={blocks.dealer} points={points}/>
          <BlockChatBubble ref={blocks.chatBubble} points={points}/>
          <BlockEmoji ref={blocks.emoji} points={points}/>
        </>
      )
    )
  }, [isTableReady])

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'}/>
        <View style={styles.Animations}>
          {animations}
          {/* {isTableReady && points.renderTestPoints()} */}
        </View>
        <TouchableOpacity style={styles.ButtonHand} onPress={triggerHandHistoryModal}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>
        <TouchableOpacity style={styles.ButtonChat} onPress={() => { store.PokerModals.setShowChatDrawer(true) }}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>
      </View>
      {/* {isTableReady && tests.renderButtons()} */}
      {modals.modals}
    </View>
  )
})
