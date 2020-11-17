import { useCallback, useRef, useState, useEffect } from 'react'
import { AudioPlayer } from '@utils'
import { useStores } from '@models'
import { AppState } from 'react-native'

export const useGameEvents = (table, points, blocks) => {

  const timerRef = useRef(null)
  const store = useStores()

  const play = useCallback((sound: string, timeout = 0) => {
    return setTimeout(() => {
      try {
        table.shouldPlaySounds && !store.isAppMinimized && AudioPlayer.playSound(sound)
      } catch (err) {
        console.error('Cannot play sound, since app is in background: ', err)
      }
    }, timeout)
  }, [table])

  const handleMain = useCallback((event, params) => {

    const time = Date.now() - params.timestamp

    if (event === 'table-init') {

      setTimeout(() => {

        const { openCards, gameChips, userSeatId, gameTotalPotAmount, gamePots, userSeats } = params

        // User Badge, Image, Label
        blocks.playerBadge.current.init(null, userSeats, store.PokerTables.isBBSelected, table.bigBlind)
        blocks.playerImage.current.init(null, userSeats)

        // Open Cards Table
        if (openCards.length > 0) {
          blocks.openCards.current.open(null, openCards)
        }

        // Deal Cards User
        const userOpenCards = []
        if (userSeatId >= 0) {
          const seat = userSeats.find((user: any) => user.seatId === userSeatId)
          userOpenCards.push({
            userCards: seat.cards,
            seatId: userSeatId
          })
        }

        const seatIndices = Array.from(userSeats).filter((user: any) => user.cards.length > 0).map((user: any) => user.seatId)
        blocks.dealCards.current.dealCards(null, seatIndices, userOpenCards)

        // Pot
        if (gamePots.length) {
          blocks.moveChips.current.updatePotsAmounts(null, gamePots)
        }

        if (gameTotalPotAmount) {
          blocks.moveChips.current.updateTotalPotAmount(gameTotalPotAmount)
        }

        // Chips
        if (gameChips.length > 0) {
          blocks.moveChips.current.betChips(null, gameChips)
        }

      }, 4000)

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
      console.log(`Not processed ${event}`)
      return null
    }

    if (event === 'table-spinner' && params.spinnerInfo) {

      blocks.timing.current.show(time, params.spinnerInfo.turnSeatId, params.spinnerInfo.timerTime)

      if (params.spinnerInfo.timerName === 'ExtraTime') {
        blocks.playerBadge.current.status(time, params.spinnerInfo.seatId, 'extraTime')
      }

      if (params.spinnerInfo.timerName === 'DisconnectedTime') {
        blocks.playerBadge.current.status(time, params.spinnerInfo.seatId, 'disconnected')
      }

    }

    if (event === 'table-winner' && params.winnerInfo.length > 0) {
      blocks.winner.current.show(time, params.winnerInfo)
    }

    if (event === 'table-user-turn') {

      blocks.playerBadge.current.status(time, params.turnInfo.seatId, params.turnInfo.turnAction)
      // blocks.playerImage.current.status(time, params.turnSeatId, params.turnAction)

      if (params.turnInfo.turnAction === 'fold') {
        blocks.playerImage.current.status(time, params.turnInfo.seatId, 'fold')
        blocks.dealCards.current.removeCards(time, params.turnInfo.seatId)
      }

    }

    // if (event === 'table-remove-cards') {
    //
    // }

    if (event === 'table-reveal-cards') {
      blocks.openCards.current.open(time, params.openCards)
    }

    if (event === 'table-bet-chips') {
      blocks.playerBadge.current.balance([{
        seatId: params.betChipsInfo.seatId, balance: params.betChipsInfo.balance,
      }], store.PokerTables.isBBSelected, table.bigBlind)
      blocks.moveChips.current.betChips(0, [{
        seatId: params.betChipsInfo.seatId, amount: params.betChipsInfo.betAmount
      }])
    }

  }, [table.isTableReady, table.pointsReady, table.spawnBlocks])

  return {
    handleMain
  }

}
