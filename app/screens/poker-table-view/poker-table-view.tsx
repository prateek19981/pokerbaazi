import React, { useEffect, useRef, useState } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/native'
import { animationEvents } from '@services'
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

export interface PokerTableViewProps {
  tableTabIndex: number
}

/**
 * Game table initialization phases:
 *
 *   1.
 */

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

  const [isEventsReady, setEventsReady] = useState(false)
  const [isBlocksReady, setBlocksReady] = useState(false)
  const [eventsAttached, setEventsAttached] = useState(false)

  const [seats, setSeats] = useState(0)
  const [cards, setCards] = useState(0)

  const modals = useGameModals(isEventsReady, tableTabIndex)
  const points = useGamePoints(isEventsReady, tableTabIndex)

  const store = useStores()
  const table = store.PokerTableMain.getOpenTable(tableTabIndex)
  const tests = useGameTests(isEventsReady, seats, points, modals)

  const onTableEvent = (event, params) => {

    // - seatInfo
    // block-deal-cards:dealCards(time, seatIndices, cards, user: {seatId, cards: []}) - dealCards
    // block-deal-cards:openCards(time, userPositionId, cards) - autoMuckCards + winnerInfo
    // block-deal-cards:removeCards(userPositionId) - leaveSeat
    // block-deal-cards:resetCards() - resetGameTable

    // block-dealer:show(time, seatId) - gameInitData
    // block-dealer:hide(time, callback) - always visible

    // block-move-chips:betChips(time, seats) - betChips
    // block-move-chips:collectChips(time) - collectTableChips
    // block-move-chips:winChips(time, seats, stackIndex) - winnerBalance or winnerInfo (seatId)

    // block-open-cards:openCards(time, cards) - revealCards
    // block-open-cards:highlightCards(time, cards) - winnerInfo:bestHandCards
    // block-open-cards:reset(time) - resetGameTable

    // block-player-badge:setUser(time, seatId, userInfo: { avatarId: number, avatarImage: string }) - userJoinGame
    // block-player-badge:setStatus(time, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') - playerStateChange
    // block-player-badge:setTurn(time, turn: 'call' | 'fold' | 'raise' | 'allin') - lastUserTurnDetails

    // block-player-image:setUser(time, userInfo: { avatarId: number, avatarImage: string }) - userJoinGame
    // block-player-image:setStatus(time, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') - playerStateChange

    // block-timing:showTiming(time, userPositionId, seconds) - showSpinner
    // block-timing:abort() - stopSpinner

    // block-winner:start(time, winners) - winnerInfo
    // block-winner:reset() - non-stop

    // console.log(`Event [${table.roomId}] [${event}]: `, JSON.stringify(params))

    const time = Date.now() - params.timestamp

    if (event === 'seatInfo') {

      const seatIds = params.seatInfoDataList.map((user) => user.seatId)
      const seatInfo = params.seatInfoDataList

      seatInfo.forEach((user) => {
        blocks.playerImage.current &&
        blocks.playerImage.current.setUser(null, user.seatId, user)
        blocks.playerBadge.current &&
        blocks.playerBadge.current.setUser(null, user.seatId, user)
      })

      // blocks.dealCards.current.dealCards(null, seatIds, seatInfo)
    }

    if (event === 'winnerInfo') {
      params.winnerInfo.forEach(winner => {
        blocks.dealCards.current &&
        blocks.dealCards.current.openCards(time, winner.seatId, winner.userCards)
      })
    }
    if (event === 'autoMuckCards') {
      console.log('autoMuckCards =============', params)
      // params.forEach(param => {
      //   blocks.dealCards.current &&
      //   blocks.dealCards.current.openCards(time, param.seatId, param.userCards)
      // })
    }
    if (event === 'leaveSeat') {
      blocks.dealCards.current &&
      blocks.dealCards.current.removeCards(time, params.seatId)
    }
    if (event === 'resetGameTable') {
      blocks.dealCards.current &&
      blocks.dealCards.current.resetCards()
    }

    if (event === 'dealCards') {
      blocks.dealCards.current.dealCards(time, params.seatIndices, params.numberOfCards, {
        cards: params.userCards,
        seatId: params.currentUserSeatId
      })
    }

    if (event === 'gameInitData') {
      blocks.dealer.current &&
      blocks.dealer.current.show(time, params.dealerSeatId)
    }

    if (event === 'userJoinGame') {
      blocks.playerImage.current &&
      blocks.playerImage.current.setUser(time, params.seatId, params)
      blocks.playerBadge.current &&
      blocks.playerBadge.current.setUser(time, params.seatId, params)
    }

    if (event === 'playerStateChange') {
      blocks.playerImage.current &&
      blocks.playerImage.current.setStatus(time, params.seatId, params.status)
      blocks.playerBadge.current &&
      blocks.playerBadge.current.setStatus(time, params.seatId, params.status)
    }

    if (event === 'lastUserTurnDetails') {
      blocks.playerBadge.current &&
      blocks.playerBadge.current.setTurn(time, params.seatId, params.lastUserTurnAction)
    }

    if (event === 'winnerInfo') {
      blocks.winner.current &&
      blocks.winner.current.start(time, params.winnerInfo)
    }

    if (event === 'showSpinner') {
      blocks.timing.current &&
      blocks.timing.current.show(time, params.seatId, params.time)
    }

    if (event === 'stopSpinner') {
      blocks.timing.current &&
      blocks.timing.current.hide()
    }
  }

  useFocusEffect(() => {
    store.PokerTableMain.setActiveGameTableIndex(tableTabIndex)
    table.setShouldQueueEvents(false)
  })

  useEffect(() => {
    table.setDomReady(true)
    table.executeEventQueue()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {

    if (table.isTableReady && !eventsAttached) {

      setEventsAttached(true)

      if (!isEventsReady) {

        // Debug table connection and game events.
        console.log('Table: ', JSON.stringify(table.roomSpecs))

        // Update ready-state.
        setEventsReady(true)
        setSeats(table.roomSpecs.maxSize)
        setCards(table.roomSpecs.numberOfDealCards)

        // Initialize points and blocks.
        points.initialize(table.roomSpecs.maxSize, 500)

        // Pre-animate every varibale with zero duration.
        // This helps to avoid delay before first animation.
        points.shiftSeats(0, 0, 0)
        points.shiftPoint(0, points.timing[0])
        points.shiftPoint(0, points.winner[0])
        points.shiftPoint(0, points.winner[1])
        points.shiftPoint(0, points.winner[2])
        points.shiftPoint(0, points.dealer[0])
        points.shiftPoint(0, points.dealer[1])

      }

      animationEvents.forEach(event => {
        table.tableEventEmitter.on(event, params => {
          onTableEvent(event, params)
        })
      })
    }

  }, [table.isTableReady]) // eslint-disable-line react-hooks/exhaustive-deps

  const renderGameBlocks = () => {
    return (
      <>
        <BlockMoveChips ref={blocks.moveChips} points={points}/>
        <BlockOpenCards ref={blocks.openCards}/>
        <BlockWinner ref={blocks.winner} points={points}/>
        <BlockPlayerImage ref={blocks.playerImage} points={points} onPress={(key) => { }}/>
        <BlockTiming ref={blocks.timing} points={points}/>
        <BlockPlayerBadge ref={blocks.playerBadge} points={points}/>
        <BlockDealCards ref={blocks.dealCards} points={points} numberOfSeats={seats} numberOfCards={cards}/>
        <BlockDealer ref={blocks.dealer} points={points}/>
      </>
    )
  }

  return (
    <View style={styles.Container}>

      <View style={styles.TableContainer}>

        <Image
          style={styles.TableBackground}
          source={images.Desk}
          fadeDuration={0}
          resizeMode={'contain'}
        />

        <View style={styles.Animations}>
          {/* {ready && points.renderTestPoints()} */}
          {isEventsReady && renderGameBlocks()}
        </View>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => {}}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

      </View>

      {isEventsReady && modals.renderModals()}

      {isEventsReady && tests.renderButtons()}

    </View>
  )
})
