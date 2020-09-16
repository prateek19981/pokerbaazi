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

export interface PokerTableViewProps {
  tableTabIndex: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {
  const { tableTabIndex } = props
  const currentSeatInfo = useRef([])
  const seatInfo = useRef({})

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
  // const testsCase = useGameTestCase()
  // TODO: Following should go into a separate file, ./import/use-game-events.tsx
  const onTableEvent = useCallback(
    (event, params) => {
      // testsCase.eventListener(event, params)
      // console.log('Calling onTableEvent()')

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

      // console.log(`Event [${roomId}] [${event}]: `, JSON.stringify(params))

      const time = Date.now() - params.timestamp
      if (event === 'seatInfo') {
        // console.log(event, params)
        const info = params.seatInfoDataList
        currentSeatInfo.current.length = 0
        seatInfo.current = {}
        info.forEach(user => {
          currentSeatInfo.current.push(user)
          seatInfo.current[user.seatId] = user
          blocks.playerImage.current.setUser(null, user.seatId, user)
          blocks.playerBadge.current.setUser(null, user.seatId, user)
        })
      }
      if (event === 'winnerInfo') {
        // console.log(event, params)
        params.winnerInfo.forEach(winnerInfo => {
          const info = seatInfo.current[winnerInfo.seatId]
          if (info) {
            blocks.playerBadge.current && blocks.playerBadge.current.setUser(null, winnerInfo.seatId, Object.assign({}, info, {
              betAmount: winnerInfo.balance
            }))
          }
        })
      }

      if (event === 'betChips') {
        const { seatId, balance } = params
        const user = seatInfo.current[seatId]
        if (user) {
          const amount = user.amount !== undefined ? user.amount : user.betAmount
          seatInfo.current[seatId] = Object.assign({}, user, {
            amount,
            betAmount: balance,
          })
          blocks.playerBadge.current &&
          blocks.playerBadge.current.setUser(null, seatId, seatInfo.current[seatId])
        }
      }

      if (event === 'showStaticBackCards') {
        const duration = 200
        const cardsCount = params.seatIndices.length * params.numberOfCards
        // console.log(event, params)
        blocks.dealCards.current.dealCards(cardsCount * duration, Array.from(params.seatIndices), 2)
      }
      if (event === 'openCards') {
        // console.log(event, params)
        blocks.dealCards.current && blocks.dealCards.current.openCards(0, params.cards)
      }
      if (event === 'leaveSeat') {
        // console.log(event, params)
        blocks.dealCards.current && blocks.dealCards.current.removeCards(0, params.seatId)
        blocks.playerImage.current && blocks.playerImage.current.setUser(0, params.seatId, null)
        blocks.playerBadge.current && blocks.playerBadge.current.setUser(0, params.seatId, null)
        currentSeatInfo.current = currentSeatInfo.current.filter(user => user.seatId !== params.seatId)
        if (params.seatId) {
          delete seatInfo.current[params.seatId]
        }
        // seatId
      }
      if (event === 'resetGameTable') {
        blocks.dealCards.current && blocks.dealCards.current.resetCards()
        points.playerImages.forEach((_, seatId) => {
          blocks.playerImage.current.setStatus(time, seatId, 'none')
          blocks.playerBadge.current.setStatus(time, seatId, 'none')
          blocks.playerBadge.current.setTurn(time, seatId, 'none')
        })
      }

      if (event === 'dealCards') {
        blocks.dealCards.current.dealCards(time, Array.from(params.seatIndices), params.numberOfCards)
      }

      if (event === 'gameInitData') {
        blocks.dealer.current && blocks.dealer.current.show(time, params.dealerSeatId)
      }

      if (event === 'userJoinGame') {
        blocks.playerImage.current && blocks.playerImage.current.setUser(time, params.seatId, params)
        blocks.playerBadge.current && blocks.playerBadge.current.setUser(time, params.seatId, params)
        currentSeatInfo.current.push(params)
        seatInfo.current[params.seatId] = params
      }

      if (event === 'playerStateChange') {
        const getCaption = status => {
          if (status === 1) return 'WaitForBB'
          else if (status === 2) return 'disconnected'
          else if (status === 3) return 'sitOut'
          return null
        }
        const status = getCaption(params.status)
        blocks.playerImage.current && blocks.playerImage.current.setStatus(time, params.seatId, status)
        blocks.playerBadge.current && blocks.playerBadge.current.setStatus(time, params.seatId, status)
      }

      if (event === 'lastUserTurnDetails') {

        // "currentUserActionInfo": Object {
        //   "betAmount": null,
        //     "lastUserTurnAction": "Fold",
        //     "seatId": 3,
        //     "userChips": 0,
        //     "userName": "powerplayer",
        // },

        // console.log('params: ', params.currentUserActionInfo)

        // const userTurnInfo = params.currentUserActionInfo
        // currentTurnInfo.current = currentTurnInfo.current.filter(item => item.seatId !== userTurnInfo.seatId)
        // currentTurnInfo.current.push(userTurnInfo)

        // Doesn't match the documentation!
        const info = params.currentUserActionInfo || params
        blocks.playerBadge.current &&
        blocks.playerBadge.current.setTurn(time, Number(info.seatId), info.lastUserTurnAction.toLowerCase())
        if (info.lastUserTurnAction === 'Fold') {
          blocks.playerImage.current && blocks.playerImage.current.setStatus(time, info.seatId, 'fold')
          blocks.playerBadge.current && blocks.playerBadge.current.setStatus(time, info.seatId, 'fold')
          blocks.dealCards.current && blocks.dealCards.current.removeCards(0, info.seatId)
        } else {
          setTimeout(() => {
            blocks.playerImage.current && blocks.playerImage.current.setStatus(0, info.seatId, 'none')
            blocks.playerBadge.current && blocks.playerBadge.current.setStatus(0, info.seatId, 'none')
            blocks.playerBadge.current && blocks.playerBadge.current.setTurn(0, info.seatId, 'none')
          }, 1500)
        }
      }

      if (event === 'winnerInfo') {
        AudioPlayer.playSound('win').catch()
        blocks.winner.current && blocks.winner.current.start(time, params.winnerInfo)
      }
      if (event === 'showSpinner') {
        blocks.timing.current && blocks.timing.current.show(time, params.seatId, params.time)
      }

      if (event === 'stopSpinner') {
        blocks.timing.current && blocks.timing.current.hide()
      }

      switch (event) {
        case 'tableChips': {
          const { eventType, timestamp, ...rest } = params
          blocks.moveChips.current.betChips(0, Object.values(rest))
          break
        }
        case 'betChips': {
          const { eventType, timestamp, ...rest } = params
          blocks.moveChips.current.betChips(0, [
            {
              seatId: rest.seatId,
              amount: rest.betAmount,
            },
          ])
          break
        }
        case 'collectTableChips':
          blocks.moveChips.current.collectChips(0)
          break
        case 'resetGameTable':
          blocks.moveChips.current.reset()
          blocks.openCards.current.reset(0)
          break
        case 'potInfo':
          if (params.potAmountList) {
            blocks.moveChips.current.updatePotsAmounts(0, params.potAmountList)
          }
          break
        case 'totalPotInfo':
          if (params.totalPotAmount) {
            blocks.moveChips.current.updateTotalPotAmount(params.totalPotAmount)
          }
          break
        case 'winnerInfo':
          blocks.moveChips.current.winChips(0, params.winnerInfo)

          if (params.winnerInfo) {
            const bestHandCards = []
            params.winnerInfo.forEach(el => {
              if (el.bestHandCards) {
                el.bestHandCards.forEach(card => {
                  if (!bestHandCards.includes(card)) {
                    bestHandCards.push(card)
                  }
                })
              }
            })

            blocks.openCards.current.highlightCards(0, bestHandCards)
          }
          break
        case 'staticTableCards':
          blocks.openCards.current.openCards(null, params.cards)
          break
        case 'revealCards':
          blocks.openCards.current.openCards(0, params.cards)
          break
        default:
          break
      }
    },
    [isTableReady], // eslint-disable-line react-hooks/exhaustive-deps
  )

  useFocusEffect(() => {
    store.PokerTableMain.setActiveTable(store.PokerTableMain.getTable(tableTabIndex))
    table.setShouldQueueEvents(false)
  })

  const onPlayerImagePress = (seatIdPressed) => {
    if (seatIdPressed === seatId) {
      console.log('Open User Modal')
      // store.PokerModals.setShowOpponentModal({
      //   tableId: roomId + '',
      //   isOpponent: false,
      //   isVisible: true,
      //   seatId
      // })
    } else {
      const seatInfo = currentSeatInfo.current.find(user => user.seatId === seatIdPressed)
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

  useEffect(() => {
    if (isSeated && seatId >= 0) {
      points.shiftSeats && points.shiftSeats(seatId, 0, 500)
    }
  }, [isSeated])

  useEffect(() => {
    return () => {
      return () => {
        table.setDomReady(false)
        table.cleanEventHandler()
      }
    }
  }, [])

  const renderGameBlocks = useCallback(() => {
    return (
      <>
        <BlockMoveChips ref={blocks.moveChips} points={points}/>
        <BlockOpenCards ref={blocks.openCards}/>
        <BlockWinner ref={blocks.winner} points={points}/>
        <BlockPlayerImage ref={blocks.playerImage} points={points} onPress={onPlayerImagePress}/>
        <BlockTiming ref={blocks.timing} points={points}/>
        <BlockPlayerBadge ref={blocks.playerBadge} points={points}/>
        <BlockDealCards
          ref={blocks.dealCards}
          points={points}
          numberOfSeats={numberOfSeats || 8}
          numberOfCards={numberOfCards || 2}
        />
        <BlockDealer ref={blocks.dealer} points={points}/>
      </>
    )
  }, [isTableReady]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'}/>

        <View style={styles.Animations}>
          {isTableReady && renderGameBlocks()}
          {/* {isTableReady && points.renderTestPoints()} */}
        </View>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => {}}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>
      </View>

      {/* {isTableReady && tests.renderButtons()} */}
      {/* {isTableReady && testsCase.renderButtons()} */}

      {isTableReady && modals.renderModals()}

    </View>
  )
})
