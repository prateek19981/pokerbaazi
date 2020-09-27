import { useCallback, useRef } from 'react'
import { AudioPlayer } from '@utils'

export const useGameEvents = (blocks, points, table, isFocused) => {

  const timerRef = useRef(null)

  return useCallback((event, params) => {

    const time = params.timestamp ? Date.now() - params.timestamp : null
    console.log('\x1b[36m%s\x1b[0m', `Event [${table.roomId}] [${event}]: `, JSON.stringify(params))
    switch (event) {
      case 'flipCardAction': {

        blocks.dealCards.current && blocks.dealCards.current.openCards(0, params.cards)
        break

      }

      case 'seatInfo': {

        const seatInfoDataList = Object.values(params.seatInfoDataList)
        blocks.playerBadge.current && blocks.playerBadge.current.init(null, seatInfoDataList)
        blocks.playerImage.current && blocks.playerImage.current.init(null, seatInfoDataList)
        break

      }

      case 'showStaticBackCards': {
        blocks.dealCards.current && blocks.dealCards.current.dealCards(null, Array.from(params.seatIndices), params.numberOfCards)
        break

      }

      case 'openCards': {

        blocks.dealCards.current && blocks.dealCards.current.openCards(0, params.cards)
        break

      }

      case 'leaveSeat': {

        blocks.dealCards.current && blocks.dealCards.current.removeCards(0, params.seatId)
        blocks.playerImage.current && blocks.playerImage.current.hide(time, params.seatId)
        blocks.playerBadge.current && blocks.playerBadge.current.hide(time, params.seatId)
        break

      }

      case 'dealCards': {

        const userCards = []
        if (params.currentUserSeatId && params.userCard) {
          userCards.push({
            userCards: Array.from(params.userCards),
            seatId: params.currentUserSeatId
          })
        }
        blocks.dealCards.current && blocks.dealCards.current.dealCards(
          time,
          Array.from(params.seatIndices),
          params.numberOfCards,
          userCards
        )
        break

      }

      case 'gameInitData': {

        blocks.dealer.current && blocks.dealer.current.show(time, params.dealerSeatId)
        break

      }

      case 'userJoinGame': {

        blocks.playerImage.current && blocks.playerImage.current.show(time, params)
        blocks.playerBadge.current && blocks.playerBadge.current.show(time, params)
        break

      }

      case 'playerStateChange': {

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
        break

      }

      case 'lastUserTurnDetails': {

        switch (params.lastUserTurnAction) {
          case 'call': { break }
          case 'fold': {
            isFocused && table.isTableReady && AudioPlayer.playSound('fold').catch()
            break
          }
          case 'raise': { break }
          case 'check': {
            isFocused && table.isTableReady && AudioPlayer.playSound('check').catch()
            break
          }
          case 'allin': { break }
        }

        blocks.playerBadge.current && blocks.playerBadge.current.turn(time, params.seatId, params.lastUserTurnAction)
        if (params.lastUserTurnAction === 'fold') {
          blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, 'fold')
          blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, 'fold')
          blocks.dealCards.current && blocks.dealCards.current.removeCards(0, params.seatId)
        }
        break

      }

      case 'showSpinner': {

        blocks.timing.current && blocks.timing.current.show(time, Number(params.seatId), Number(params.time))
        // console.warn((Number(params.time) - 2) * 1000)
        timerRef.current = setTimeout(() => AudioPlayer.playSound('timeEnding').catch(), (Number(params.time) - 3) * 1000)
        if (params.timeName === 'ExtraTime') {
          AudioPlayer.playSound('timeEnding').catch()
          blocks.playerBadge.current && blocks.playerBadge.current.turn(time, params.seatId, 'extraTime')
        }
        break

      }

      case 'stopSpinner': {

        clearInterval(timerRef.current)
        blocks.timing.current && blocks.timing.current.hide()
        break

      }

      case 'tableChips': {

        const { eventType, timestamp, ...rest } = params
        blocks.moveChips.current && blocks.moveChips.current.betChips(0, Object.values(rest))
        break

      }

      case 'betChips': {

        const { eventType, timestamp, ...rest } = params
        blocks.playerBadge.current && blocks.playerBadge.current.balance([params])
        blocks.moveChips.current && blocks.moveChips.current.betChips(0, [
          {
            seatId: rest.seatId,
            amount: rest.betAmount,
          },
        ])
        isFocused && table.isTableReady && AudioPlayer.playSound('betChips').catch()
        break

      }

      case 'collectTableChips': {

        blocks.moveChips.current.collectChips(0)
        isFocused && table.isTableReady && AudioPlayer.playSound('collectionChips').catch()
        break

      }

      case 'resetGameTable': {

        blocks.dealCards.current && blocks.dealCards.current.resetCards()
        blocks.moveChips.current && blocks.moveChips.current.reset()
        blocks.openCards.current && blocks.openCards.current.reset(0)

        blocks.playerImage.current && blocks.playerImage.current.clean(time)
        blocks.playerBadge.current && blocks.playerBadge.current.clean(time)
        break

      }

      case 'potInfo': {

        if (params.potAmountList) {
          blocks.moveChips.current && blocks.moveChips.current.updatePotsAmounts(0, params.potAmountList)
        }
        break

      }

      case 'totalPotInfo': {
        if (params.totalPotAmount) {
          blocks.moveChips.current && blocks.moveChips.current.updateTotalPotAmount(params.totalPotAmount)
        }
        break
      }

      case 'winnerInfo': {

        blocks.winner.current && blocks.winner.current.start(time, params.winnerInfo)
        blocks.playerBadge.current && blocks.playerBadge.current.balance(params.winnerInfo)
        blocks.moveChips.current && blocks.moveChips.current.winChips(0, params.winnerInfo)

        // isFocused && table.isTableReady && AudioPlayer.playSound('winnerChip').catch()
        isFocused && table.isTableReady && AudioPlayer.playSound('win').catch()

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

          blocks.openCards.current && blocks.openCards.current.highlight(0, bestHandCards)
        }
        break
      }

      case 'staticTableCards': {
        blocks.openCards.current && blocks.openCards.current.open(0, params.cards)
        break
      }

      case 'revealCards': {
        if (blocks.openCards.current) {
          const numberOfCards = params.cards.length
          if (isFocused && table.isTableReady) {
            if (numberOfCards === 5) {
              AudioPlayer.playSound('river').catch()
            } else if (numberOfCards === 4) {
              AudioPlayer.playSound('turn').catch()
            } else if (numberOfCards >= 0) {
              AudioPlayer.playSound('flop').catch()
            }
          }

          blocks.openCards.current.open(0, params.cards)
        }
        // blocks.openCards.current && blocks.openCards.current.open(0, params.cards)
        break
      }

      case 'topUpDetails': {
        // console.log('topUpDetails', { params })
        blocks.playerBadge.current && blocks.playerBadge.current.balance(params.balance)
        break
      }

      default:
        break
    }
  },
  [table.isTableReady],
  )
}
