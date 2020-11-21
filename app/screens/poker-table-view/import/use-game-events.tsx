import { useCallback, useRef, useState, useEffect } from 'react'
import { AudioPlayer } from '@utils'
import { useStores } from '@models'
import { Alert, AppState } from 'react-native'
import { DURATION_BLOCKS } from '../poker-table-view.config'

export const useGameEvents = (table, points, blocks) => {

  const timerRef = useRef(null)
  const store = useStores()

  const play = useCallback((sound: string, timeout = 0) => {
    return setTimeout(async () => {
      try {
        if (table.isAudible && !store.isAppMinimized) {
          // console.log('Playing sound: ', table.id, sound, table.isAudible)
          await AudioPlayer.playSound(sound)
        }
      } catch (err) {
        console.error('Cannot play sound: ', err)
      }
    }, timeout)
  }, [table])

  const handleMain = useCallback((event, params) => {

    const time = Date.now() - params.timestamp

    if (event === 'table-init') {

      setTimeout(() => {

        // User Badge, Image, Label
        blocks.playerBadge.current.init(null, params.userSeats, store.PokerTables.isBBSelected, table.gameBigBlind)
        blocks.playerImage.current.init(null, params.userSeats)

        // Open Cards Table
        blocks.openCards.current.open(null, params.openCards)

        // Deal Cards User
        blocks.dealCards.current.dealCards(null, params.userSeats, params.userSeatId)

        // Pot
        blocks.moveChips.current.updatePotsAmounts(null, params.gamePots)
        blocks.moveChips.current.updateTotalPotAmount(params.gameTotalPotAmount)

        // Chips
        blocks.moveChips.current.betChips(null, params.gameChips)

        // Dealer
        blocks.dealer.current.show(time, params.dealSeatId)

      }, 1000)

    }

    // DELETE
    // =================
    if (
      !blocks.dealCards.current ||
      !blocks.moveChips.current ||
      !blocks.openCards.current ||
      !blocks.playerImage.current ||
      !blocks.playerBadge.current ||
      !blocks.timing.current ||
      !blocks.winner.current ||
      !blocks.dealer.current ||
      !blocks.chatBubble.current ||
      !blocks.emoji.current) {
      return null
    }

    else if (event === 'table-user-seats') {
      // User Badge, Image, Label
      blocks.playerBadge.current.init(null, params.seats, store.PokerTables.isBBSelected, table.gameBigBlind)
      blocks.playerImage.current.init(null, params.seats)
    }

    else if (event === 'table-spinner') {
      timerRef.current = play('timeEnding', (params.spinnerInfo.timerTime - 3) * 1000)
      blocks.timing.current.show(time, params.spinnerInfo.turnSeatId, params.spinnerInfo.timerTime)
    }

    else if (event === 'table-stop-spinner') {
      clearTimeout(timerRef.current)
      blocks.timing.current.hide()
    }

    else if (event === 'table-winner') {
      play('win')
      // This event can not provide userSeatId, so need to take it from model
      const userSeatId = table.userSeatId
      blocks.winner.current.show(time, params.winnerInfo)
      blocks.dealCards.current.openCards(time, params.userCards, userSeatId)
      blocks.moveChips.current.winChips(0, params.winnerInfo)
      blocks.playerBadge.current.balance(params.winnerInfo, store.PokerTables.isBBSelected, table.gameBigBlind)

      const bestHandCards = params.winnerInfo.reduce((prev, winner) => prev.concat(winner.bestHandCards.filter(card => !prev.includes(card))), [])
      blocks.openCards.current.highlight(0, bestHandCards)
    }

    else if (event === 'table-show-cards') {
      // This event can not provide userSeatId, so need to take it from model
      const userSeatId = table.userSeatId
      blocks.dealCards.current.openCards(time, params.userCards, userSeatId)
    }

    else if (event === 'table-user-status') {
      ['call', 'fold', 'raise', 'check'].includes(params.turnInfo.status) && play(params.turnInfo.status)

      blocks.playerBadge.current.status(time, params.turnInfo.seatId, params.turnInfo.status)
      blocks.playerImage.current.status(time, params.turnInfo.seatId, params.turnInfo.status)
    }

    else if (event === 'table-wait-for-bb') {
      blocks.playerBadge.current.status(time, params.seatId, params.status)
      blocks.playerImage.current.status(time, params.seatId, params.status)
    }

    else if (event === 'table-reserve-seat') {
      blocks.playerBadge.current.status(time, params.seatId, params.state)
      blocks.playerImage.current.status(time, params.seatId, params.state)
    }

    else if (event === 'table-user-sit-out') {

      // FIXME: We are getting this event but following code does not set sitOut icon.

      blocks.playerBadge.current.status(time, params.seatId, params.state)
      blocks.playerImage.current.status(time, params.seatId, params.state)
    }

    else if (event === 'table-user-disconnect') {
      blocks.playerBadge.current.status(time, params.seatId, params.state)
      blocks.playerImage.current.status(time, params.seatId, params.state)
    }

    else if (event === 'table-remove-cards') {
      blocks.dealCards.current.removeCards(time, params.removeCardsInfo.seatId)
    }

    else if (event === 'table-reveal-cards') {
      const numberOfCards = params.openCards.length

      if (numberOfCards === 5) play('river')
      else if (numberOfCards === 4) play('turn')
      else play('flop')

      blocks.openCards.current.open(time, params.openCards)
    }

    else if (event === 'table-bet-chips') {
      play('betChips')
      blocks.playerBadge.current.balance(params.betChipsInfo, store.PokerTables.isBBSelected, table.gameBigBlind)
      blocks.moveChips.current.betChips(time, params.betChipsInfo)
    }

    else if (event === 'table-collect-chips') {
      play('collectionChips')
      blocks.moveChips.current.collectChips(time)
    }

    else if (event === 'table-chat-message') {
      blocks.chatBubble.current.show(params.chatMessage.seatId, params.chatMessage.message)
    }

    else if (event === 'table-show-emoji') {
      blocks.emoji.current.show(params.emojiDetails.emojiSeatId, params.emojiDetails.emojiId)
    }

    else if (event === 'table-join-seat') {
      blocks.playerImage.current.show(time, params.joinSeat)
      blocks.playerBadge.current.show(time, params.joinSeat, store.PokerTables.isBBSelected, table.gameBigBlind)
    }

    else if (event === 'table-shift-seats') {
      const userSeatId = table.userSeatId
      points.shiftSeats(userSeatId, 0, DURATION_BLOCKS.SHIFT_SEATS)
    }

    else if (event === 'table-free-seat') {
      blocks.dealCards.current.removeCards(0, params.removeSeat.seatId)
      blocks.playerImage.current.hide(time, params.removeSeat.seatId)
      blocks.playerBadge.current.hide(time, params.removeSeat.seatId)
    }

    else if (event === 'table-pots') {
      blocks.moveChips.current.updatePotsAmounts(null, params.gamePots)
    }

    else if (event === 'table-total-pot') {
      blocks.moveChips.current.updateTotalPotAmount(params.gameTotalPotAmount)
    }

    else if (event === 'table-deal-cards') {
      play('cardsDeal')
      blocks.dealCards.current.dealCards(time, params.userSeats, params.userSeatId)
    }

    else if (event === 'table-set-dealer') {
      blocks.dealer.current.show(time, params.dealSeatId)
    }

    else if (event === 'table-reset') {
      blocks.dealCards.current.resetCards(time)
      blocks.moveChips.current.reset()
      blocks.openCards.current.reset(0)
      blocks.playerImage.current.clean(time)
      blocks.playerBadge.current.clean(time)
      blocks.timing.current.hide()
      clearTimeout(timerRef.current)
    }

    else if (event === 'table-top-up-chips') {
      const { isTopUpSuccess, balance } = params
      if (isTopUpSuccess) {
        blocks.playerBadge.current.balance([{ seatId: table.userSeatId, balance }], store.PokerTables.isBBSelected, table.gameBigBlind)
      }
      Alert.alert('Top up', `${params.topUpMessage}`)
    }

  }, [table.isTableReady, table.pointsReady, table.spawnBlocks])

  const stopEvents = useCallback(() => {
    clearTimeout(timerRef.current)
  }, [])

  return {
    handleMain,
    stopEvents,
  }

}
