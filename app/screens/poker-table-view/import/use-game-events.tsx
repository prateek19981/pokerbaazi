import { useCallback, useRef, useState, useEffect } from 'react'
import * as Haptics from 'expo-haptics'
import { AudioPlayer } from '@utils'
import { useStores } from '@models'
import { PokerTableView } from '../../../models/poker-tables/poker-table-view'
import { PlayerPoints } from './use-game-points'
import { DURATION_BLOCKS } from '../poker-table-view.config'
import { useGameState } from '../../poker-table-main/poker-table-main-state'
import { SnackbarDuration, SnackbarStatus } from '../../../components/toaster/constants'
import { config } from '@config'

enum DELAY_TIME {
  'flop' = DURATION_BLOCKS.OPEN_CARDS_FLOP_OPEN_1 + DURATION_BLOCKS.OPEN_CARDS_FLOP_MOVE_1,
  'turn' = DURATION_BLOCKS.OPEN_CARDS_TURN_OPEN_1 + DURATION_BLOCKS.OPEN_CARDS_TURN_MOVE_1,
  'river' = DURATION_BLOCKS.OPEN_CARDS_RIVER_OPEN_1 + DURATION_BLOCKS.OPEN_CARDS_RIVER_MOVE_1,
  'flopRit' = DURATION_BLOCKS.OPEN_CARDS_FLOP_OPEN_2,
  'turnRit' = DURATION_BLOCKS.OPEN_CARDS_TURN_OPEN_2,
  'riverRit' = DURATION_BLOCKS.OPEN_CARDS_RIVER_OPEN_2
}

export const useGameEvents = (table: PokerTableView, points: PlayerPoints, blocks, modals) => {

  const timerRef = useRef(null) // Maybe use NodeJS.Timeout as it's type, confirm if it is okay for desktop version
  const handStrengthRef = useRef(null)
  const store = useStores()

  const gameState = useGameState(table?.roomId)

  const play = useCallback(async (sound: string) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        await AudioPlayer.playSound(sound, false)
      }
    } catch (err) {
      console.error('Cannot play sound: ', sound, err)
    }
  }, [table, store.isAppMinimized])

  const vibrate = useCallback(() => {
    try {
      if (table.canVibrate && !store.isAppMinimized) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).then()
      }
    } catch (err) {
      console.error('Cannot vibrate: ', err)
    }
  }, [table, store.isAppMinimized])

  useEffect(() => {
    const usersBalance = gameState.state?.userSeats.map(user => {
      const balance = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind)
      return { seatId: user.seatId, balance }
    })

    if (blocks.moveChips.current) {
      const userChips = blocks.moveChips.current.currentChipsArr.current.map(user => {
        const amount = store.PokerTables.getFormattedBalance(user.amount, gameState.state?.gameBigBlind)
        return { ...user, amount }
      })
      const pots = [...blocks.moveChips.current.currentPots.current].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind))

      blocks.moveChips.current.updateTotalPotAmount(store.PokerTables.getFormattedBalance(gameState.state?.gameTotalPotAmount, gameState.state?.gameBigBlind))
      blocks.moveChips.current.updatePotsAmounts(null, pots)
      blocks.moveChips.current.betChips(null, userChips)
    }

    blocks.playerBadge.current && blocks.playerBadge.current.balance(usersBalance)
  }, [store.PokerTables.isBBSelected, store.PokerTables.isShowRoundedChipStack, gameState.state?.gameBigBlind])

  let flipCardResp = []
  let ritWinningHand = []
  const handleMain = useCallback((event: string, params: any) => {
    const seatsArray = new Array(gameState.state?.gameNumberOfSeats || params.gameNumberOfSeats).fill(0)
    const theme = store.PokerTables.pokerTableSettings.currentTheme

    const time = params.timestamp ? Date.now() - params.timestamp : null
    // QUEUED EVENTS FROM THE MODEL:

    if (event === 'table-init') {

      // Set player seat rotation.
      const shiftSeatId = params.userSeatId !== -1 ? params.userSeatId : 0
      points.shiftSeats(shiftSeatId, 0)

      // Formatting users balances
      const seats = params.userSeats.map(user => {
        const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind)
        return { ...user, stake }
      })

      // Formatting pots amount
      const pots = [...params.gamePots].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind))
      const potsRit = [...params.gamePotsRit].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind))

      // Formatting chips amount
      const userChips = params.gameChips.map(user => {
        const amount = store.PokerTables.getFormattedBalance(user.amount, gameState.state?.gameBigBlind)
        return { ...user, amount }
      })

      // Formatting total pot amount
      const totalPotAmount = store.PokerTables.getFormattedBalance(params.gameTotalPotAmount, gameState.state?.gameBigBlind)
      // blocks.moveChips.current && blocks.moveChips.current.currentPots.current = params.gameTotalPotAmount

      // Setting seats with no player to cross or empty icon

      blocks.commonValues.current.setCurrentUserSeated(params.userSeated)
      blocks.commonValues.current.setTourney(gameState.state?.isTourney)

      if (blocks.moveChips.current) {
        blocks.moveChips.current.currentPots.current = [...params.gamePots]
        blocks.moveChips.current.currentChipsArr.current = [...params.gameChips]
      }
      blocks.playerBadge.current && blocks.playerBadge.current.init(null, seats, gameState.state.userNotes, true)
      blocks.playerImage.current && blocks.playerImage.current.init(null, seats, true)
      blocks.openCards.current && blocks.openCards.current.open(null, params.openCards, theme.frontCardType, theme.backCardType)
      blocks.dealCards.current && blocks.dealCards.current.dealCards(null, seats, params.userSeatId, theme.frontCardType, theme.backCardType)
      blocks.moveChips.current && blocks.moveChips.current.updateTotalPotAmount(totalPotAmount)
      blocks.moveChips.current && blocks.moveChips.current.updatePotsAmounts(null, { pots, potsRit })
      blocks.moveChips.current && blocks.moveChips.current.betChips(null, userChips)
      blocks.dealer.current && blocks.dealer.current.show(null, params.dealSeatId)

    }

    else if (event === 'table-reset' || event === 'table-connect') {
      let resetTime = time
      flipCardResp = []
      ritWinningHand = []

      if (event === 'table-connect') {
        resetTime = null
        blocks.openCards.current && blocks.openCards.current.reset(null)
      } else {
        blocks.openCards.current && blocks.openCards.current.reset(0)
      }
      blocks.dealCards.current && blocks.dealCards.current.resetCards(resetTime)
      blocks.moveChips.current && blocks.moveChips.current.reset()
      blocks.playerImage.current && blocks.playerImage.current.clean(resetTime)
      blocks.playerBadge.current && blocks.playerBadge.current.clean()
      blocks.dealCards.current && blocks.dealCards.current.resetPercentage()
      blocks.handStrength.current && blocks.handStrength.current.hide()
      blocks.winningHand.current && blocks.winningHand.current.hide()
      blocks.winner.current && blocks.winner.current.reset()
      blocks.timing.current && blocks.timing.current.hide()
      blocks.timing.current && blocks.timing.current.hideBalanceTimer()
      clearTimeout(timerRef.current)

    }

    else if (event === 'table-spinner-timing-show') {
      if (params.spinnerInfo.turnSeatId === gameState.state?.userSeatId) {
        vibrate()
        play('playerTurn').then(() => {})
        timerRef.current = setTimeout(() => { play('timeEnding').then(() => {}) }, (params.spinnerInfo.timerTime - 6) * 1000)
      }
      blocks.timing.current && blocks.timing.current.show(time, params.spinnerInfo.turnSeatId, params.spinnerInfo.timerTime, params.isExtraTimer)
    }

    else if (event === 'table-spinner-timing-hide') {
      clearTimeout(timerRef.current)
      blocks.timing.current && blocks.timing.current.hide()
    }

    else if (event === 'table-spinner-timing-stop') {
      clearTimeout(timerRef.current)
      blocks.timing.current && blocks.timing.current.stop(params.seatId)
    }

    else if (event === 'table-dealer-show') {
      blocks.dealer.current && blocks.dealer.current.show(time, params.dealSeatId)
    }

    else if (event === 'table-player-image-init') {
      blocks.playerImage.current && blocks.playerImage.current.init(null, params.seats)
    }

    else if (event === 'table-player-image-show') {
      blocks.playerImage.current && blocks.playerImage.current.show(time, params.joinSeat)

      blocks.playerImage.current && blocks.playerImage.current.status(null, params.joinSeat.seatId, 'none')
      if (params.userSeated) {
        blocks.commonValues.current.setCurrentUserSeated(true)
      }

    }

    else if (event === 'table-player-extra-timer-show') {
      blocks.timing.current && blocks.timing.current.showBalanceTimer(params.availableExtraTime)
    }
    else if (event === 'table-player-extra-timer-hide') {
      blocks.timing.current && blocks.timing.current.hideBalanceTimer()
    }

    else if (event === 'table-player-image-status') {
      if (params.status === 'waitingForBlinds') {
        // Here we have put check because we cannot limit this event at connector
        // and this event applies only to users which are in the game.
        const user = gameState.state?.userSeats.find(user => user.seatId === params.seatId && user.cards.length)
        !user && blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, params.status)
      } else {
        blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, params.status)
      }
    }

    else if (event === 'table-player-image-hide') {
      blocks.playerImage.current && blocks.playerImage.current.hide(time, params.seatId)
      if (params.userWasSeated) {
        blocks.commonValues.current.setCurrentUserSeated(false)
      }
    }

    else if (event === 'table-player-badge-init') {

      const seats = params.seats.map(user => {
        const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind)
        return { ...user, stake }
      })

      blocks.playerBadge.current && blocks.playerBadge.current.init(null, seats, gameState.state.userNotes)
    }

    else if (event === 'table-player-badge-show') {
      const stake = store.PokerTables.getFormattedBalance(params.joinSeat.stake, gameState.state?.gameBigBlind)
      params.joinSeat.stake = stake
      blocks.playerBadge.current && blocks.playerBadge.current.show(time, params.joinSeat, gameState.state.userNotes)
    }

    else if (event === 'table-player-badge-status') {
      ['fold', 'check'].includes(params.status) && play(params.status)
      if (params.status === 'waitingForBlinds') {
        // Here we have put check because we cannot limit this event at connector
        // and this event applies only to users which are in the game.
        const user = gameState.state?.userSeats.find(user => user.seatId === params.seatId && user.cards.length)
        !user && blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, params.status)
      } else {
        blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, params.status)
      }
    }

    else if (event === 'table-player-badge-balance') {

      const userChips = params.betChipsInfo.map(user => {
        const balance = store.PokerTables.getFormattedBalance(user.balance, gameState.state?.gameBigBlind)
        return { ...user, balance }
      })

      blocks.playerBadge.current && blocks.playerBadge.current.balance(userChips)
    }

    else if (event === 'table-player-badge-update-balance') {

      const userChips = params.betChipsInfo.map(betChipUser => {
        const userCurrentBalance = gameState.state?.userSeats.find(user => user.seatId === betChipUser.seatId)?.stake || 0
        const balance = store.PokerTables.getFormattedBalance(betChipUser.balance + userCurrentBalance, gameState.state?.gameBigBlind)
        return { ...betChipUser, balance }
      })

      blocks.playerBadge.current && blocks.playerBadge.current.balance(userChips)
    }

    else if (event === 'table-player-badge-hide') {
      blocks.playerBadge.current && blocks.playerBadge.current.hide(time, params.seatId)
    }

    else if (event === 'table-move-chips-bet-chips') {
      play('betChips').then(() => {})
      const currentChipsArr = blocks.moveChips.current.currentChipsArr.current
      params.betChipsInfo.forEach(chips => {
        const seatId = chips.seatId
        const findSeatIndex = currentChipsArr.findIndex(user => user.seatId === seatId)
        if (findSeatIndex !== -1) {
          blocks.moveChips.current.currentChipsArr.current.splice(findSeatIndex, 1, chips)
        } else {
          blocks.moveChips.current.currentChipsArr.current.push(chips)
        }
      })
      const userChips = params.betChipsInfo.map(user => {
        const amount = store.PokerTables.getFormattedBalance(user.amount, gameState.state?.gameBigBlind)
        return { ...user, amount }
      })

      blocks.moveChips.current && blocks.moveChips.current.betChips(time, userChips)
    }

    else if (event === 'table-move-chips-win-chips') {
      play('chipDistribution').then(() => {})
      blocks.moveChips.current && blocks.moveChips.current.winChips(0, params.winnerInfo, params.isRITWinner)
    }

    else if (event === 'table-move-chips-collect-chips') {
      blocks.moveChips.current.currentChipsArr.current = []
      play('chipCollection').then(() => {})
      blocks.moveChips.current && blocks.moveChips.current.collectChips(time)
    }

    else if (event === 'table-move-chips-update-pot-amounts') {
      blocks.moveChips.current.currentPots.current = [...params.gamePots]
      const pots = params.gamePots ? [...params.gamePots].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind)) : []
      const potsRit = params.gamePotsRit ? [...params.gamePotsRit].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind)) : []

      blocks.moveChips.current && blocks.moveChips.current.updatePotsAmounts(time, { pots, potsRit })
    }

    else if (event === 'table-move-chips-update-total-pot-amount') {
      blocks.moveChips.current && blocks.moveChips.current.updateTotalPotAmount(store.PokerTables.getFormattedBalance(params.gameTotalPotAmount, gameState.state?.gameBigBlind))
    }

    else if (event === 'table-chat-bubble-show' && !store.PokerTables.isChatBubbleHidden && !store.PokerTables.isChatMuteAll) {
      blocks.chatBubble.current && blocks.chatBubble.current.show(params.chatMessage.seatId, params.chatMessage.message)
    }

    else if (event === 'table-emoji-show') {
      if (params.showOnAllPlayers && gameState.state?.isTourney) {
        gameState.state && gameState.state.userSeats.forEach(user => {
          blocks.emoji.current && blocks.emoji.current.show(user.seatId, params.emojiId, params.emojiSeatId === gameState.state.userSeatId)
        })
      } else {
        blocks.emoji.current && blocks.emoji.current.show(params.emojiSeatId, params.emojiId, params.emojiSeatId === gameState.state.userSeatId)
      }
    }

    else if (event === 'table-winner-show') {
      const winners = [...params.winnerInfo]
      params.winnerInfo = winners.map(winner => {
        const winnerProfit = store.PokerTables.getFormattedBalance(winner.winnerProfit, gameState.state?.gameBigBlind)
        winner.formattedWinnerProfit = winnerProfit
        return winner
      })
      blocks.winner.current && blocks.winner.current.show(time, params.winnerInfo)
    }

    else if (event === 'table-deal-cards-highlight') {
      blocks.dealCards.current && blocks.dealCards.current.highlightCards(time, params.winnerInfo)
    }

    else if (event === 'table-deal-cards-open-cards') {
      if (flipCardResp.length !== params.userCards.length) {
        blocks.playerBadge.current && blocks.playerBadge.current.clean(time, false, true)
        flipCardResp = [...params.userCards]
        play('flipCard').then(() => {})
        blocks.dealCards.current && blocks.dealCards.current.openCards(time, params.userCards, gameState.state?.userSeatId, theme.frontCardType, theme.backCardType)
      }
    }

    else if (event === 'table-deal-cards-deal-cards') {
      play('cardsDeal').then(() => {})
      blocks.dealCards.current && blocks.dealCards.current.dealCards(time, params.userSeats, params.userSeatId, theme.frontCardType, theme.backCardType)
    }

    else if (event === 'table-deal-cards-remove-cards') {
      blocks.dealCards.current && blocks.dealCards.current.removeCards(time, params.seatId)
    }

    else if (event === 'table-deal-cards-dim-cards') {
      blocks.dealCards.current && blocks.dealCards.current.dimCards(time, params.seatId)
    }

    else if (event === 'table-player-badge-clean') {
      blocks.playerBadge.current && blocks.playerBadge.current.clean(time, params.isNextRound)
    }

    else if (event === 'table-open-cards-open') {

      const numberOfCards = params.openCards.length

      if (numberOfCards === 5) play('river').then(() => {})
      else if (numberOfCards === 4) play('turn').then(() => {})
      else play('flop').then(() => {})

      blocks.openCards.current && blocks.openCards.current.open(time, params.openCards, theme.frontCardType, theme.backCardType)

    }

    else if (event === 'table-open-cards-highlight') {
      let secondTime = false
      const bestHandCards = params.winnerInfo.reduce((prev, winner) =>
        prev.concat(winner.bestHandCards.filter(card => !prev.includes(card))), [])
      if (ritWinningHand.length > 0) {
        blocks.openCards.current && blocks.openCards.current.removehighlight()
        secondTime = true
      } else {
        ritWinningHand = [...bestHandCards]
      }
      blocks.openCards.current && blocks.openCards.current.highlight(0, bestHandCards, secondTime)
    }

    else if (event === 'table-shift-seats') {
      points.shiftSeats(gameState.state?.userSeatId, DURATION_BLOCKS.SHIFT_SEATS)
    }

    else if (event === 'table-player-hand-strength-show') {
      const timeout = DELAY_TIME[params.flopState] || 0
      handStrengthRef.current = setTimeout(() => {
        blocks.handStrength.current && blocks.handStrength.current.show(params.handStrength)
      }, timeout)
    }

    else if (event === 'table-player-hand-strength-hide') {
      blocks.handStrength.current && blocks.handStrength.current.hide()
    }

    else if (event === 'table-winning-hand-show') {
      const isRITCardsOpen = (gameState.state.openCards)?.length > 5
      blocks.winningHand.current && blocks.winningHand.current && blocks.winningHand.current.show(params.winningHand, isRITCardsOpen)
    }

    else if (event === 'table-winning-hand-hide') {
      blocks.winningHand.current && blocks.winningHand.current.hide()
    }

    else if (event === 'table-win-percentage') {
      const winPercentagesInfo = { }
      for (const user in params.winPercentages) {
        const userInfo = gameState.state.userSeats.find(seat => seat.userId === Number(user))
        if (userInfo) winPercentagesInfo[userInfo.seatId] = String(params.winPercentages[user])
      }
      blocks.dealCards.current && blocks.dealCards.current.showPercentage(winPercentagesInfo, time)
    }

    else if (event === 'table-top-up-show-status') {
      store.ToasterStore.addSnackbar(`${params.topUpMessage}`, SnackbarStatus.REQUESTED, true, SnackbarDuration.MEDIUM)
    }

    else if (event === 'table-rebuy-status') {
      store.ToasterStore.addSnackbar(`${params.reBuyMessage}`, SnackbarStatus.REQUESTED, true, SnackbarDuration.MEDIUM)
    }

    else if (event === 'table-add-on-status') {
      store.ToasterStore.addSnackbar(`${params.addOnMessage}`, SnackbarStatus.REQUESTED, true, SnackbarDuration.MEDIUM)
    }

    else if (event === 'table-user-update-player-notes') {
      blocks.playerBadge.current && blocks.playerBadge.current.updateBorder(params)
    }

    else if (event === 'table-set-user-avatar') {
      if (gameState.state?.userSeated) {
        blocks.playerImage.current.updateAvatar({ seatId: gameState.state?.userSeatId, avatarId: params })
      }
    }

    else if (event === 'table-bounty-show') {
      const bountyChipsArr = params.seats.map(seat => {
        const bountyAmount = store.PokerTables.getFormattedBalance(seat.bountyAmount, gameState.state?.gameBigBlind)
        return { ...seat, bountyAmount }
      })
      blocks.bountyChips.current && blocks.bountyChips.current.show(bountyChipsArr)
    }

    // else if (event === 'table-bounty-hide') {
    //   blocks.bountyChips.current && blocks.bountyChips.current.hide()
    // }

    else if (event === 'table-bounty-hide-chip') {
      blocks.bountyChips.current && blocks.bountyChips.current.hideChip(params.seatId)
    }

    // -------------------------------------- Modals Events ------------------------------------- //

    else if (event === 'table-player-action-show') {
      // console.log('params', JSON.stringify(params))
      modals.raiseAction.current && modals.raiseAction.current.hide()
      modals.playerAction.current && modals.playerAction.current.show(params)
      modals.raiseAction.current && modals.raiseAction.current.setData(params)
    }

    else if (event === 'table-player-action-hide') {
      modals.playerAction.current && modals.playerAction.current.hide()
      modals.raiseAction.current && modals.raiseAction.current.hide()
    }

    else if (event === 'table-player-advance-action-show') {
      const stake = gameState.state.userSeats.find(user => user.seatId === gameState.state.userSeatId)?.stake || 0
      if (!gameState.state.isSitOut && stake > 0) { // Checking if user has gone all in then do not show advance buttons, this implementation should be shifted to backend
        modals.advanceAction.current && modals.advanceAction.current.show(params)
      }
    }

    else if (event === 'table-player-advance-action-hide') {
      modals.advanceAction.current && modals.advanceAction.current.hide()
    }

    else if (event === 'table-tourney-message-show') {
      modals.tourneyMessage.current && modals.tourneyMessage.current.show(params.gameTableMessagesDetails)
    }

    else if (event === 'table-tourney-message-hide') {
      modals.tourneyMessage.current && modals.tourneyMessage.current.hide()
    }

    else if (event === 'table-tourney-break-show') {
      modals.tourneyBreak.current && modals.tourneyBreak.current.show(params.gameTableMessagesDetails)
    }

    else if (event === 'table-tourney-break-hide') {
      modals.tourneyBreak.current && modals.tourneyBreak.current.hide()
    }

    else if (event === 'table-tourney-break-timer-set') {
      modals.tourneyBreak.current && modals.tourneyBreak.current.setTimer(params.tourneyBreakTimer)
    }

    else if (event === 'table-tourney-winner-show') {
      modals.bounty.current && modals.bounty.current.show(params.gameTourneyWinnerDetails)
    }

    else if (event === 'table-tourney-bounty-show') {
      modals.bounty.current && modals.bounty.current.show(params)
    }

    else if (event === 'table-add-on-action-show') {
      modals.addOnAction.current && modals.addOnAction.current.show()
    }

    else if (event === 'table-add-on-action-hide') {
      modals.addOnAction.current && modals.addOnAction.current.hide()
    }

    else if (event === 'table-add-on-modal-show') {
      modals.addOn.current && modals.addOn.current.show(params.gameAddOnDetails)
    }

    else if (event === 'table-add-on-modal-hide') {
      modals.addOn.current && modals.addOn.current.hide()
    }

    else if (event === 'table-rejoin-show') {
      modals.reJoin.current && modals.reJoin.current.show(params.isAutoSitout)
    }

    else if (event === 'table-rejoin-hide') {
      modals.reJoin.current && modals.reJoin.current.hide()
    }

    else if (event === 'table-post-blinds-show') {
      if (gameState.state?.userSeats.length > 2) {
        modals.postBlinds.current && modals.postBlinds.current.show(params)
      }
    }

    else if (event === 'table-post-blinds-hide') {
      modals.postBlinds.current && modals.postBlinds.current.hide()
    }

    else if (event === 'table-waiting-list-show') {
      modals.joinWaitingList.current && modals.joinWaitingList.current.show(params)
    }

    else if (event === 'table-waiting-list-hide') {
      modals.joinWaitingList.current && modals.joinWaitingList.current.hide()
    }

    else if (event === 'table-rebuy-show') {
      modals.rebuy.current && modals.rebuy.current.show(params.gameReBuyDetails)
    }

    else if (event === 'table-rebuy-hide') {
      modals.rebuy.current && modals.rebuy.current.hide()
    }

    else if (event === 'table-common-message-show') {
      modals.commonMessage.current && modals.commonMessage.current.show(params.gameTableMessagesDetails)
    }

    else if (event === 'table-block-user') {
      store.PokerTables.setShowBuyIn({ isVisible: false })
      modals.commonMessage.current && modals.commonMessage.current.show(params)
    }

    else if (event === 'table-buy-in-open') {
      store.PokerTables.setShowBuyIn({ isVisible: true, autoOpen: true })
    }

    else if (event === 'table-player-tab-indicator-show') {
      table.getTableTabTimer(true)
    }

    else if (event === 'table-player-tab-indicator-hide') {
      table.getTableTabTimer(false)
    }

    else if (event === 'table-player-tab-cards-show') {
      table.getTableTabCards(params.userCards)
    }

    else if (event === 'table-player-tab-cards-hide') {
      table.getTableTabCards([])
    }

    else if (event === 'table-chat-message') {
      const { userId } = store.AuthDetails
      if (userId === params.chatMessage.userId) {
        table.setChatMessages(params.chatMessage)
      } else if (!store.PokerTables.isChatMuteAll && !(params.chatMessage.seatId === -1 && store.PokerTables.isSpectatorChatMuted)) {
        table.setChatMessages(params.chatMessage)
      }
    }

  }, [table.isReady])

  const stopEvents = useRef(() => {
    clearTimeout(timerRef.current)
    clearTimeout(handStrengthRef.current)
  }).current

  return {
    handleMain,
    stopEvents
  }

}
