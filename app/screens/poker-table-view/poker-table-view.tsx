import React, { useEffect, useRef, useState } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/native'
import { animationEvents } from '@services'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'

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

import { useGameModals } from './import/use-game-modals'
import { useGamePoints } from './import/use-game-points'
import { useGameTests } from './import/use-game-tests'

export interface PokerTableViewProps {
  tableTabIndex: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { tableTabIndex } = props

  const refs = {
    dealCards: useRef(null),
    dealer: useRef(null),
    moveChips: useRef(null),
    openCards: useRef(null),
    playerBadge: useRef(null),
    playerImage: useRef(null),
    timing: useRef(null),
    winner: useRef(null),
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

  const onTableReady = () => {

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

  }

  const onTableEvent = (event, params) => {

    // Animation binding map:
    //
    // - seatInfo
    // animation-deal-cards:dealCards(time, seatIndices, cards, user: {seatId, cards: []}) - dealCards
    // animation-deal-cards:openCards(time, userPositionId, cards) - autoMuckCards + winnerInfo
    // animation-deal-cards:removeCards(userPositionId) - leaveSeat
    // animation-deal-cards:resetCards() - resetGameTable
    // animation-dealer:show(time, seatId) - gameInitData
    // animation-dealer:hide(time, callback) - always visible
    // animation-move-chips:betChips(time, seats) - betChips
    // animation-move-chips:collectChips(time) - collectTableChips
    // animation-move-chips:winChips(time, seats, stackIndex) - winnerBalance or winnerInfo (seatId)
    // animation-open-cards:openCards(time, cards) - revealCards
    // animation-open-cards:highlightCards(time, cards) - winnerInfo:bestHandCards
    // animation-open-cards:reset(time) - resetGameTable
    // animation-player-badge:setUser(time, seatId, userInfo: { avatarId: number, avatarImage: string }) - userJoinGame
    // animation-player-badge:setStatus(time, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') - playerStateChange
    // animation-player-badge:setTurn(time, turn: 'call' | 'fold' | 'raise' | 'allin') - lastUserTurnDetails
    // animation-player-image:setUser(time, userInfo: { avatarId: number, avatarImage: string }) - userJoinGame
    // animation-player-image:setStatus(time, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') - playerStateChange
    // animation-timing:showTiming(time, userPositionId, seconds) - showSpinner
    // animation-timing:abort() - stopSpinner
    // animation-winner:start(time, winners) - winnerInfo
    // animation-winner:reset() - non-stop

    console.log(`Event [${table.roomId}] [${event}]: `, JSON.stringify(params))

    const time = Date.now() - params.timestamp

    if (event === 'seatInfo') {

      const seatIds = params.seatInfoDataList.map((user) => user.seatId)
      const seatInfo = params.seatInfoDataList

      seatInfo.forEach((user) => {
        refs.playerImage.current.setUser(null, user.seatId, user)
        refs.playerBadge.current.setUser(null, user.seatId, user)
      })

      refs.dealCards.current.dealCards(null, seatIds, seatInfo)

    }

  }

  useFocusEffect(() => {
    store.PokerTableMain.setActiveGameTableIndex(tableTabIndex)
    table && table.setShouldQueueEvents(false)
  })

  useEffect(() => {
    table && table.setDomReady(true)
    table.executeEventQueue()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {

    if (table.isTableReady && !eventsAttached) {

      setEventsAttached(true)

      onTableReady()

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
        <BlockDealCards ref={refs.dealCards} points={points} numberOfSeats={seats} numberOfCards={cards}/>
        <BlockDealer ref={refs.dealer} points={points}/>
        <BlockMoveChips ref={refs.moveChips} points={points}/>
        <BlockOpenCards ref={refs.openCards}/>
        <BlockWinner ref={refs.winner} points={points}/>
        <BlockPlayerImage ref={refs.playerImage} points={points} onPress={(key) => { }}/>
        <BlockTiming ref={refs.timing} points={points}/>
        <BlockPlayerBadge ref={refs.playerBadge} points={points}/>
      </>
    )
  }

  return (
    <View style={styles.Container}>

      <View style={styles.TableContainer}>

        <Image style={styles.TableBackground}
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
