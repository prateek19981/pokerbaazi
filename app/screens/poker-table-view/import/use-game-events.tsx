import { useCallback } from 'react'
import { AudioPlayer } from '@utils'

export const useGameEvents = function(blocks, points, table) {
  return useCallback(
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

      // console.log('\x1b[36m%s\x1b[0m', `Event [${table.roomId}] [${event}]: `, JSON.stringify(params))

      const time = params.timestamp ? Date.now() - params.timestamp : null
      if (event === 'seatInfo') {
        const seatInfoDataList = Object.values(params.seatInfoDataList)

        blocks.playerBadge.current && blocks.playerBadge.current.init(null, seatInfoDataList)
        blocks.playerImage.current && blocks.playerImage.current.init(null, seatInfoDataList)
        // seatInfoDataList.forEach((user: any) => {
        //   if (user.caption === 'fold') {
        //     blocks.dealCards.current && blocks.dealCards.current.removeCards(0, user.seatId)
        //   }
        // })
      } else if (event === 'betChips') {
        blocks.playerBadge.current && blocks.playerBadge.current.balance([params])
      } else if (event === 'showStaticBackCards') {
        const duration = 200
        const cardsCount = params.seatIndices.length * params.numberOfCards
        blocks.dealCards.current.dealCards(cardsCount * duration, Array.from(params.seatIndices), params.numberOfCards)
      } else if (event === 'openCards') {
        blocks.dealCards.current && blocks.dealCards.current.openCards(0, params.cards)
      } else if (event === 'leaveSeat') {
        blocks.dealCards.current && blocks.dealCards.current.removeCards(0, params.seatId)
        blocks.playerImage.current && blocks.playerImage.current.hide(time, params.seatId)
        blocks.playerBadge.current && blocks.playerBadge.current.hide(time, params.seatId)
      } else if (event === 'resetGameTable') {
        blocks.dealCards.current && blocks.dealCards.current.resetCards()
      } else if (event === 'dealCards') {
        blocks.dealCards.current.dealCards(time, Array.from(params.seatIndices), params.numberOfCards)
      } else if (event === 'gameInitData') {
        blocks.dealer.current && blocks.dealer.current.show(time, params.dealerSeatId)
      } else if (event === 'userJoinGame') {
        blocks.playerImage.current && blocks.playerImage.current.show(time, params)
        blocks.playerBadge.current && blocks.playerBadge.current.show(time, params)
      } else if (event === 'playerStateChange') {
        const getCaption = status => {
          if (status === 1) return 'WaitForBB'
          else if (status === 2) return 'disconnected'
          else if (status === 3) return 'sitOut'
          else if (status === 4) return 'Reserved'
          return 'none'
        }

        const status = getCaption(params.status)
        blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, status)
        blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, status)
      } else if (event === 'lastUserTurnDetails') {
        blocks.playerBadge.current && blocks.playerBadge.current.turn(time, params.seatId, params.lastUserTurnAction)
        switch (params.lastUserTurnAction) {
          case 'call': { break }
          case 'fold': {
            AudioPlayer.playSound('fold').catch()
            break
          }
          case 'raise': { break }
          case 'check': {
            AudioPlayer.playSound('check').catch()
            break
          }
          case 'allin': { break }
        }
        if (params.lastUserTurnAction === 'fold') {
          blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, 'fold')
          blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, 'fold')
          blocks.dealCards.current && blocks.dealCards.current.removeCards(0, params.seatId)
        }
      } else if (event === 'winnerInfo') {
        AudioPlayer.playSound('winnerChip').catch()
        blocks.winner.current && blocks.winner.current.start(time, params.winnerInfo)
        blocks.playerBadge.current && blocks.playerBadge.current.balance(params.winnerInfo)
      } else if (event === 'showSpinner') {
        blocks.timing.current && blocks.timing.current.show(time, Number(params.seatId), Number(params.time))
        if (params.timeName === 'ExtraTimer') {
          blocks.playerBadge.current && blocks.playerBadge.current.turn(time, params.seatId, 'extraTimer')
        }
      } else if (event === 'stopSpinner') {
        blocks.timing.current && blocks.timing.current.hide()
      }

      switch (event) {
        case 'tableChips': {
          const { eventType, timestamp, ...rest } = params
          // TODO: Fix this
          // console.log({ rest: Object.values(rest) })
          blocks.moveChips.current.betChips(0, Object.values(rest))
          break
        }
        case 'betChips': {
          const { eventType, timestamp, ...rest } = params
          AudioPlayer.playSound('betChips').catch()
          blocks.moveChips.current.betChips(0, [
            {
              seatId: rest.seatId,
              amount: rest.betAmount,
            },
          ])
          break
        }
        case 'collectTableChips':
          AudioPlayer.playSound('collectionChips').catch()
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

            blocks.openCards.current.highlight(0, bestHandCards)
          }
          break
        case 'staticTableCards':
          blocks.openCards.current.open(0, params.cards)
          break
        case 'revealCards':
          blocks.openCards.current.open(0, params.cards)
          break
        case 'topUpDetails':
          // console.log('topUpDetails', { params })
          blocks.playerBadge.current && blocks.playerBadge.current.balance(params.balance)
          break
        default:
          break
      }
    },
    [table.isTableReady], // eslint-disable-line react-hooks/exhaustive-deps
  )
}
