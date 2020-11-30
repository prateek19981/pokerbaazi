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
        console.error('Cannot play sound: ', sound, err)
      }
    }, timeout)
  }, [table])

  const handleMain = useCallback((type, params) => {

    const time = params.timestamp > 0 ? Date.now() - params.timestamp : null

    // QUEUED EVENTS FROM THE MODEL:
    // console.log(`Event [${table.id}/${time}/${type}]: `, JSON.stringify(params))

    if (type === 'table-init') {

      // // Set player seat rotation.
      const shiftSeatId = ((table.userSeatId || table.userSeatId === 0) && table.userSeatId > -1) ? table.userSeatId : 0

      console.log('shiftSeatId: ', shiftSeatId)

      points.shiftSeats(shiftSeatId, 0, 0)

      blocks.playerBadge.current.init(null, params.userSeats, store.PokerTables.isBBSelected, table.gameBigBlind)
      blocks.playerImage.current.init(null, params.userSeats)
      blocks.openCards.current.open(null, params.openCards)
      blocks.dealCards.current.dealCards(null, params.userSeats, params.userSeatId)
      blocks.moveChips.current.updateTotalPotAmount(params.gameTotalPotAmount)
      blocks.moveChips.current.updatePotsAmounts(null, params.gamePots)
      blocks.moveChips.current.betChips(null, params.gameChips)
      blocks.dealer.current.show(null, params.dealSeatId)

      // const userSeatId = table.userSeatId
      // points.shiftSeats(userSeatId, 0, DURATION_BLOCKS.SHIFT_SEATS)

    }

    else if (type === 'table-user-seats') {
      blocks.playerBadge.current.init(null, params.seats, store.PokerTables.isBBSelected, table.gameBigBlind)
      blocks.playerImage.current.init(null, params.seats)
    }

    else if (type === 'table-spinner') {
      timerRef.current = play('timeEnding', (params.spinnerInfo.timerTime - 3) * 1000)
      blocks.timing.current.show(time, params.spinnerInfo.turnSeatId, params.spinnerInfo.timerTime)
    }

    else if (type === 'table-stop-spinner') {
      clearTimeout(timerRef.current)
      blocks.timing.current.hide()
    }

    else if (type === 'table-winner') { // This event can not provide userSeatId, so need to take it from the model
      const bestHandCards = params.winnerInfo.reduce((prev, winner) => prev.concat(winner.bestHandCards.filter(card => !prev.includes(card))), [])
      play('win')
      blocks.winner.current.show(time, params.winnerInfo)
      blocks.dealCards.current.openCards(time, params.userCards, table.userSeatId)
      blocks.moveChips.current.winChips(0, params.winnerInfo)
      blocks.playerBadge.current.balance(params.winnerInfo, store.PokerTables.isBBSelected, table.gameBigBlind)
      blocks.openCards.current.highlight(0, bestHandCards)
    }

    else if (type === 'table-show-cards') { // This event can not provide userSeatId, so need to take it from the model
      blocks.dealCards.current.openCards(time, params.userCards, table.userSeatId)
    }

    else if (type === 'table-user-status') {
      ['call', 'fold', 'raise', 'check'].includes(params.turnInfo.status) && play(params.turnInfo.status)
      blocks.playerBadge.current.status(time, params.turnInfo.seatId, params.turnInfo.status)
      blocks.playerImage.current.status(time, params.turnInfo.seatId, params.turnInfo.status)
    }

    else if (type === 'table-wait-for-bb') {
      // Here we have put check because we cannot limit this event at connector
      // and this event applies only to users which are in the game.
      const user = table.userSeats.find(user => user.seatId === params.seatId && user.cards.length)
      if (!user) {
        blocks.playerBadge.current.status(time, params.seatId, params.status)
        blocks.playerImage.current.status(time, params.seatId, params.status)
      }
    }

    else if (type === 'table-reserve-seat') {
      blocks.playerBadge.current.status(time, params.seatId, params.state)
      blocks.playerImage.current.status(time, params.seatId, params.state)
    }

    else if (type === 'table-user-sit-out') { // FIXME: We are getting this event but following code does not set sitOut icon
      blocks.playerBadge.current.status(time, params.seatId, params.state)
      blocks.playerImage.current.status(time, params.seatId, params.state)
    }

    else if (type === 'table-user-disconnect') {
      blocks.playerBadge.current.status(time, params.seatId, params.state)
      blocks.playerImage.current.status(time, params.seatId, params.state)
    }

    else if (type === 'table-remove-cards') {
      blocks.dealCards.current.removeCards(time, params.removeCardsInfo.seatId)
    }

    else if (type === 'table-reveal-cards') {
      const numberOfCards = params.openCards.length

      if (numberOfCards === 5) play('river')
      else if (numberOfCards === 4) play('turn')
      else play('flop')

      blocks.openCards.current.open(time, params.openCards)
    }

    else if (type === 'table-bet-chips') {
      play('betChips')
      blocks.playerBadge.current.balance(params.betChipsInfo, store.PokerTables.isBBSelected, table.gameBigBlind)
      blocks.moveChips.current.betChips(time, params.betChipsInfo)
    }

    else if (type === 'table-collect-chips') {
      play('collectionChips')
      blocks.moveChips.current.collectChips(time)
    }

    else if (type === 'table-chat-message') {
      blocks.chatBubble.current.show(params.chatMessage.seatId, params.chatMessage.message)
    }

    else if (type === 'table-show-emoji') {
      blocks.emoji.current.show(params.emojiDetails.emojiSeatId, params.emojiDetails.emojiId)
    }

    else if (type === 'table-join-seat') {
      blocks.playerImage.current.show(time, params.joinSeat)
      blocks.playerBadge.current.show(time, params.joinSeat, store.PokerTables.isBBSelected, table.gameBigBlind)
    }

    else if (type === 'table-shift-seats') {
      const userSeatId = table.userSeatId
      points.shiftSeats(userSeatId, 0, DURATION_BLOCKS.SHIFT_SEATS)
    }

    else if (type === 'table-free-seat') {
      blocks.dealCards.current.removeCards(0, params.removeSeat.seatId)
      blocks.playerImage.current.hide(time, params.removeSeat.seatId)
      blocks.playerBadge.current.hide(time, params.removeSeat.seatId)
    }

    else if (type === 'table-pots') {
      blocks.moveChips.current.updatePotsAmounts(null, params.gamePots)
    }

    else if (type === 'table-total-pot') {
      blocks.moveChips.current.updateTotalPotAmount(params.gameTotalPotAmount)
    }

    else if (type === 'table-deal-cards') {
      play('cardsDeal')
      blocks.dealCards.current.dealCards(time, params.userSeats, params.userSeatId)
    }

    else if (type === 'table-set-dealer') {
      blocks.dealer.current.show(time, params.dealSeatId)
    }

    else if (type === 'table-reset') {
      blocks.dealCards.current.resetCards(time)
      blocks.moveChips.current.reset()
      blocks.openCards.current.reset(0)
      blocks.playerImage.current.clean(time)
      blocks.playerBadge.current.clean(time)
      blocks.timing.current.hide()
      clearTimeout(timerRef.current)
    }

    else if (type === 'table-top-up-chips') {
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
