import { useCallback, useRef, useState, useEffect } from 'react'
import { AudioPlayer } from '@utils'
import { useStores } from '@models'
import { Alert, AppState, Vibration } from 'react-native'
import { DURATION_BLOCKS, enableAudio } from '../poker-table-view.config'
import { config } from '@config'
import * as Haptics from 'expo-haptics'


export const useGameEvents = (table, state, points, blocks) => {

  const timerRef = useRef(null)
  const store = useStores()

  const { staticGameState } = state

  const play = useCallback(async (sound: string) => {
    try {
      if (table.isAudible && !store.isAppMinimized && enableAudio) {
        await AudioPlayer.playSound(sound)
      }
    } catch (err) {
      console.error('Cannot play sound: ', sound, err)
    }
  }, [table])

  const vibrate = useCallback(() => {
    try {
      if (table.canVibrate && !store.isAppMinimized) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)
      }
    } catch (err) {
      console.error('Cannot vibrate: ', err)
    }
  }, [table])

  useEffect(() => {
    const usersBalance = table.userSeats.map(user => {
      const balance = store.PokerTables.getFormattedBalance(user.stake, table.gameBigBlind)
      return { seatId: user.seatId, balance }
    })

    blocks.playerBadge.current && blocks.playerBadge.current.balance(usersBalance)
  }, [store.PokerTables.isBBSelected, store.PokerTables.isShowRoundedChipStack, table.gameBigBlind])

  const handleMain = useCallback((type, params) => {

    const seatsArray = new Array(staticGameState.gameNumberOfSeats || params.gameNumberOfSeats).fill(0)
    const theme = store.PokerTables.pokerTableSettings.currentTheme

    const time = params.timestamp ? Date.now() - params.timestamp : null

    // QUEUED EVENTS FROM THE MODEL:
    // console.log(`Event [${table.id}/${time}/${type}]: `, JSON.stringify(params))

    if (type === 'table-init') {

      // Set player seat rotation.
      const shiftSeatId = ((table.userSeatId || table.userSeatId === 0) && table.userSeatId > -1) ? table.userSeatId : 0
      points.shiftSeats(shiftSeatId, 0, 0)

      // Formatting users balances
      const seats = params.userSeats.map(user => {
        const stake = store.PokerTables.getFormattedBalance(user.stake, table.gameBigBlind)
        return { ...user, stake }
      })

      // Formatting pots amount
      const pots = [...params.gamePots].map(pot => store.PokerTables.getFormattedAmount(pot))

      // Formatting chips amount
      const userChips = params.gameChips.map(user => {
        const amount = store.PokerTables.getFormattedAmount(user.amount)
        return { ...user, amount }
      })

      // Formatting total pot amount
      const totalPotAmount = store.PokerTables.getFormattedAmount(params.gameTotalPotAmount)

      // Setting seats with no player to cross or empty icon

      if (table.isTourney) {
        seatsArray.forEach((_, index) => {
          // In tourneys empty seats will always have empty icon
          blocks.playerImage.current && blocks.playerImage.current.status(null, index, 'empty')
        })
      } else if (table.isTourney || params.userSeated) {
        seatsArray.forEach((_, index) => {
          if (params.userSeats.findIndex(user => user.seatId === index) < 0) {
            blocks.playerImage.current && blocks.playerImage.current.status(null, index, 'empty')
          }
        })
      }

      blocks.playerBadge.current && blocks.playerBadge.current.init(null, seats)
      blocks.playerImage.current && blocks.playerImage.current.init(null, seats)
      blocks.openCards.current && blocks.openCards.current.open(null, params.openCards, theme.frontCardType, theme.backCardType)
      blocks.dealCards.current && blocks.dealCards.current.dealCards(null, seats, params.userSeatId, theme.frontCardType, theme.backCardType)
      blocks.moveChips.current && blocks.moveChips.current.updateTotalPotAmount(totalPotAmount)
      blocks.moveChips.current && blocks.moveChips.current.updatePotsAmounts(null, pots)
      blocks.moveChips.current && blocks.moveChips.current.betChips(null, userChips)
      blocks.dealer.current && blocks.dealer.current.show(null, params.dealSeatId)

    }

    else if (type === 'table-reset' || type === 'table-disconnect') {
      blocks.dealCards.current && blocks.dealCards.current.resetCards(time)
      blocks.moveChips.current && blocks.moveChips.current.reset()
      blocks.openCards.current && blocks.openCards.current.reset(0)
      blocks.playerImage.current && blocks.playerImage.current.clean(time)
      blocks.playerBadge.current && blocks.playerBadge.current.clean(time)
      blocks.handStrength.current && blocks.handStrength.current.hide()
      blocks.winningHand.current && blocks.winningHand.current.hide()
      blocks.timing.current && blocks.timing.current.hide()
      clearTimeout(timerRef.current)
    }

    else if (type === 'table-spinner-timing-show') {
      if (params.spinnerInfo.turnSeatId === table.userSeatId) {
        vibrate()
        timerRef.current = setTimeout(() => { play('timeEnding').then(() => {}) }, (params.spinnerInfo.timerTime - 5) * 1000)
      }
      blocks.timing.current && blocks.timing.current.show(time, params.spinnerInfo.turnSeatId, params.spinnerInfo.timerTime)
    }

    else if (type === 'table-spinner-timing-hide') {
      clearTimeout(timerRef.current)
      blocks.timing.current && blocks.timing.current.hide()
    }

    else if (type === 'table-dealer-show') {
      blocks.dealer.current && blocks.dealer.current.show(time, params.dealSeatId)
    }

    else if (type === 'table-player-image-init') {
      blocks.playerImage.current && blocks.playerImage.current.init(null, params.seats)
    }

    else if (type === 'table-player-image-show') {
      blocks.playerImage.current && blocks.playerImage.current.show(time, params.joinSeat)

      blocks.playerImage.current && blocks.playerImage.current.status(null, params.joinSeat.seatId, 'none')

      if (params.userSeated && !table.isTourney) {
        seatsArray.forEach((_, index) => {
          if (index !== params.joinSeat.seatId && table.userSeats.findIndex(user => user.seatId === index) < 0) {
            blocks.playerImage.current && blocks.playerImage.current.status(null, index, 'empty')
          }
        })
      }

    }

    else if (type === 'table-player-image-status') {
      if (params.status === 'waitingForBlinds') {
        // Here we have put check because we cannot limit this event at connector
        // and this event applies only to users which are in the game.
        const user = table.userSeats.find(user => user.seatId === params.seatId && user.cards.length)
        !user && blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, params.status)
      } else if (params.status === 'none' && table.userSeated) {
        blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, 'empty')
      } else {
        blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, params.status)
      }
    }

    else if (type === 'table-player-image-hide') {
      blocks.playerImage.current && blocks.playerImage.current.hide(time, params.seatId)

      if (params.userWasSeated && !table.isTourney) {
        seatsArray.forEach((_, index) => {
          if (table.userSeats.findIndex(user => user.seatId === index) < 0) {
            blocks.playerImage.current && blocks.playerImage.current.status(time, index, 'none')
          }
        })
      } else if (table.userSeated || table.isTourney) {
        blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, 'empty')
      }
    }

    else if (type === 'table-player-badge-init') {

      const seats = params.seats.map(user => {
        const stake = store.PokerTables.getFormattedBalance(user.stake, table.gameBigBlind)
        return { ...user, stake }
      })

      blocks.playerBadge.current && blocks.playerBadge.current.init(null, seats)
    }

    else if (type === 'table-player-badge-show') {
      const stake = store.PokerTables.getFormattedBalance(params.joinSeat.stake, table.gameBigBlind)
      params.joinSeat.stake = stake
      blocks.playerBadge.current && blocks.playerBadge.current.show(time, params.joinSeat)
    }

    else if (type === 'table-player-badge-status') {
      ['call', 'fold', 'raise', 'check'].includes(params.status) && play(params.status)
      if (params.status === 'waitingForBlinds') {
        // Here we have put check because we cannot limit this event at connector
        // and this event applies only to users which are in the game.
        const user = table.userSeats.find(user => user.seatId === params.seatId && user.cards.length)
        !user && blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, params.status)
      } else {
        blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, params.status)
      }
    }

    else if (type === 'table-player-badge-balance') {

      const userChips = params.betChipsInfo.map(user => {
        const balance = store.PokerTables.getFormattedBalance(user.balance, table.gameBigBlind)
        return { ...user, balance }
      })

      blocks.playerBadge.current && blocks.playerBadge.current.balance(userChips)
    }

    else if (type === 'table-player-badge-hide') {
      blocks.playerBadge.current && blocks.playerBadge.current.hide(time, params.seatId)
    }

    else if (type === 'table-move-chips-bet-chips') {
      play('betChips').then(() => {})

      const userChips = params.betChipsInfo.map(user => {
        const amount = store.PokerTables.getFormattedAmount(user.amount)
        return { ...user, amount }
      })

      blocks.moveChips.current && blocks.moveChips.current.betChips(time, userChips)
    }

    else if (type === 'table-move-chips-win-chips') {
      play('win').then(() => {})
      blocks.moveChips.current && blocks.moveChips.current.winChips(0, params.winnerInfo)
    }

    else if (type === 'table-move-chips-collect-chips') {
      play('collectionChips').then(() => {})
      blocks.moveChips.current && blocks.moveChips.current.collectChips(time)
    }

    else if (type === 'table-move-chips-update-pot-amounts') {
      const pots = [...params.gamePots].map(pot => store.PokerTables.getFormattedAmount(pot))

      blocks.moveChips.current && blocks.moveChips.current.updatePotsAmounts(time, pots)
    }

    else if (type === 'table-move-chips-update-total-pot-amount') {
      blocks.moveChips.current && blocks.moveChips.current.updateTotalPotAmount(store.PokerTables.getFormattedAmount(params.gameTotalPotAmount))
    }

    else if (type === 'table-chat-bubble-show') {
      blocks.chatBubble.current && blocks.chatBubble.current.show(params.chatMessage.seatId, params.chatMessage.message)
    }

    else if (type === 'table-emoji-show') {
      if (params.showOnAllPlayers && table.isTourney) {
        table.userSeats.forEach(user => {
          blocks.emoji.current && blocks.emoji.current.show(user.seatId, params.emojiId)
        })
      } else {
        blocks.emoji.current && blocks.emoji.current.show(params.emojiSeatId, params.emojiId)
      }

    }

    else if (type === 'table-winner-show') {
      const winners = [...params.winnerInfo]
      params.winnerInfo = winners.map(winner => {
        const winnerProfit = store.PokerTables.getFormattedAmount(winner.winnerProfit)
        winner.winnerProfit = winnerProfit
        return winner
      })
      blocks.winner.current && blocks.winner.current.show(time, params.winnerInfo)
    }

    else if (type === 'table-deal-cards-highlight') {
      blocks.dealCards.current && blocks.dealCards.current.highlightCards(time, params.winnerInfo)
    }

    else if (type === 'table-deal-cards-open-cards') {
      blocks.dealCards.current && blocks.dealCards.current.openCards(time, params.userCards, table.userSeatId, theme.frontCardType, theme.backCardType)
    }

    else if (type === 'table-deal-cards-deal-cards') {
      play('cardsDeal').then(() => {})
      blocks.dealCards.current && blocks.dealCards.current.dealCards(time, params.userSeats, params.userSeatId, theme.frontCardType, theme.backCardType)
    }

    else if (type === 'table-deal-cards-remove-cards') {
      blocks.dealCards.current && blocks.dealCards.current.removeCards(time, params.seatId)
    }

    else if (type === 'table-deal-cards-dim-cards') {
      blocks.dealCards.current && blocks.dealCards.current.dimCards(time, params.seatId)
    }

    else if (type === 'table-open-cards-open') {

      const numberOfCards = params.openCards.length

      if (numberOfCards === 5) play('river').then(() => {})
      else if (numberOfCards === 4) play('turn').then(() => {})
      else play('flop').then(() => {})

      blocks.openCards.current && blocks.openCards.current.open(time, params.openCards, theme.frontCardType, theme.backCardType)

    }

    else if (type === 'table-open-cards-highlight') {
      const bestHandCards = params.winnerInfo.reduce((prev, winner) =>
        prev.concat(winner.bestHandCards.filter(card => !prev.includes(card))), [])
      blocks.openCards.current && blocks.openCards.current.highlight(0, bestHandCards)
    }

    else if (type === 'table-shift-seats') {
      points.shiftSeats(table.userSeatId, 0, DURATION_BLOCKS.SHIFT_SEATS)
    }

    else if (type === 'table-player-hand-strength-show') {
      blocks.handStrength.current && blocks.handStrength.current.show(params.handStrength)
    }

    else if (type === 'table-player-hand-strength-hide') {
      blocks.handStrength.current && blocks.handStrength.current.hide()
    }

    else if (type === 'table-winning-hand-show') {
      blocks.winningHand.current && blocks.winningHand.current.show(params.winningHand, params.isRITCardsOpen)
    }

    else if (type === 'table-top-up-show-status') {
      Alert.alert('Top up', `${params.topUpMessage}`,
        [{ text: 'OK', onPress: () => table.setTopUpSucess(false) }])
    }

    else if (type === 'table-rebuy-status') {
      Alert.alert('Re Buy', `${params.reBuyMessage}`)
    }

    else if (type === 'table-add-on-status') {
      Alert.alert('Add On', `${params.addOnMessage}`)
    }

  }, [table.isReady])

  const stopEvents = useCallback(() => {
    clearTimeout(timerRef.current)
  }, [])

  return {
    handleMain,
    stopEvents,
  }

}
