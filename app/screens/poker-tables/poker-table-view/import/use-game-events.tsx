import { useCallback, useRef, useEffect } from 'react'

import { AppHaptics, AudioPlayer, convertNumberToCommasKLC, SoundType } from '@utils'
import { SNACKBAR_STATUS } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { Sentry } from '@services'
import { translate } from '@translate'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { PlayerPoints } from './use-game-points'
import { DURATION_BLOCKS } from '../poker-table-view.config'
import { useGameState } from '../../poker-table-main/poker-table-main-state'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { tableDesks, tableBackgrounds } from '../assets'
import { Logger } from '../../../../services/logger'

export const useGameEvents = (table: PokerTableView, points: PlayerPoints, blocks, modals, sharedComponents: SharedComponentsRef, tableIndex: number) => {

  const store = useStores()
  const currentTableIndex = useRef(tableIndex)
  const gameState = useGameState(table?.roomId)

  const play = useCallback(async (sound: SoundType) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        await AudioPlayer.playSound(sound, false)
      }
    } catch (err) {
      Sentry.log(`Cannot play sound: ${JSON.stringify({ err })}`)
    }
  }, [table])

  const vibrate = useCallback(() => {
    try {
      if (table.canVibrate && !store.isAppMinimized) {
        AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Heavy)
      }
    } catch (err) {
      Sentry.log(`Cannot vibrate: ${JSON.stringify({ err })}`)
    }
  }, [table])

  useEffect(() => {
    const usersBalance = gameState.state?.userSeats.map(user => {
      const balance = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
      return { seatId: user.seatId, balance }
    })

    if (blocks.moveChips.current) {
      const userChips = blocks.moveChips.current.currentChipsArr.current.map(user => {
        const amount = store.PokerTables.getFormattedBalance(user.amount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
        return { ...user, amount }
      })
      const potsInfo = {
        pots: [...blocks.moveChips.current.currentPots.current].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind, gameState.state?.isTourney)),
        potsRit: [...blocks.moveChips.current.currentPotsRit.current].map(potRit => store.PokerTables.getFormattedBalance(potRit, gameState.state?.gameBigBlind, gameState.state?.isTourney))
      }
      const totalPotAmount = store.PokerTables.getFormattedBalance(gameState.state?.gameTotalPotAmount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
      const hideTotalPot = gameState.state?.gameTotalPotAmount === 0

      blocks.moveChips.current.updateTotalPotAmount(totalPotAmount, hideTotalPot)
      blocks.moveChips.current.updatePotsAmounts(null, potsInfo)
      blocks.moveChips.current.betChips(null, userChips)
    }

    blocks.player.current && blocks.player.current.balance(usersBalance)
  }, [store.PokerTables.isBBTourneySelected, store.PokerTables.isBBCashGameSelected, gameState.state?.gameBigBlind])

  useEffect(() => {
    const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
    const isFinalGame = gameState?.state?.isFinalGame
    const tableThemeId = gameState?.state?.tableThemeId
    if (currentTheme) {

      const { frontCardType, backCardType } = currentTheme
      let { backgroundType } = currentTheme
      let deskType = backgroundType
      if (table.lobbyId === 11) {
        backgroundType = 'tourneyBackgroundZoom'
        deskType = 'tourneyDeskZoom'
      }
      if (!isFinalGame && !tableThemeId) {
        // Updating Desk image
        sharedComponents.desk.current[currentTableIndex.current] && sharedComponents.desk.current[currentTableIndex.current].setNativeProps({ source: tableDesks[deskType] })

        // Updating Background image
        sharedComponents.background.current[currentTableIndex.current] && sharedComponents.background.current[currentTableIndex.current].setNativeProps({ source: tableBackgrounds[backgroundType] })
      }

      // Updating table and deal cards front and back
      blocks.openCards.current && blocks.openCards.current.updateCards(frontCardType, backCardType)
      blocks.dealCards.current && blocks.dealCards.current.updateCards(frontCardType, backCardType)
    }
  }, [store.PokerTables.pokerTableSettings.currentTheme])

  useEffect(() => {
    currentTableIndex.current = tableIndex
    const currentUser = gameState.state.userSeats.find(user => user.seatId === gameState.state.userSeatId)
    if (currentUser?.cards && currentUser?.cards?.length > 0) {
      sharedComponents.tabs.current.showTabCards(tableIndex, currentUser.cards, 0)
    } else {
      sharedComponents.tabs.current.hideTabCards(tableIndex, 0)
    }
    if ((gameState.state.turnSeatId || gameState.state.turnSeatId === 0) && (gameState.state.turnSeatId === gameState.state.userSeatId)) {
      sharedComponents.tabs.current.toggleTabTimer(tableIndex, true, 0)
    } else {
      sharedComponents.tabs.current.toggleTabTimer(tableIndex, false, 0)
    }
  }, [tableIndex])

  let flipCardResp = []

  const handleMain = useCallback((event: string, params: any) => {
    try {
      const theme = store.PokerTables.pokerTableSettings.currentTheme
      let syncTable = false
      const prvHandId = gameState.state?.gameHandId

      const time = params.timestamp ? Date.now() - params.timestamp : null
      // QUEUED EVENTS FROM THE MODEL:

      // Below check is to always sync the game state on basis of handIds from BE, probably remove this once all related bugs gets fixed.
      if (params?.gameHandId) {
        if (gameState.state?.gameHandId) {
          if (gameState.state.gameHandId !== params.gameHandId) {
            if (gameState.state.lastGameResetHandId !== gameState.state.gameHandId) { // Checking if last table-reset is called or not
              syncTable = true
            }
            gameState.setState(table.roomId, { gameHandId: params.gameHandId })
          }
        } else {
          gameState.setState(table.roomId, { gameHandId: params.gameHandId })
        }
      }

      Logger.log(`Frontend - Event - ${event} roomId - ${table.roomId} params - ${JSON.stringify(params)} `)

      if (event === 'table-init') {
        // Setting player rotation accordingly to the current position of user in 'dealer chat' for zoom
        if (params.isZoomGame && params.isDummyTable) {
          const shiftSeatId = params.userSeatId !== -1 ? params.userSeatId : 0
          points.shiftSeats(shiftSeatId, 0, true, true)

          // Formatting users balances
          const seats = params.userSeats.map(user => {
            const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
            return { ...user, stake }
          })
          blocks.commonValues.current && blocks.commonValues.current.setZoomGame(params.isZoomGame)
          blocks.player.current && blocks.player.current.init(null, seats, gameState.state.userNotes, true)
          return
        }

        // Set player seat rotation.
        const shiftSeatId = params.userSeatId !== -1 ? params.userSeatId : 0
        points.shiftSeats(shiftSeatId, 0, true, (params.tableShifting || params.isZoomGame))

        // Formatting users balances
        const seats = params.userSeats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, stake }
        })

        // Formatting pots amount
        const pots = [...params.gamePots].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind, gameState.state?.isTourney))
        const potsRit = [...params.gamePotsRit].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind, gameState.state?.isTourney))

        // Formatting chips amount
        const userChips = params.gameChips.map(user => {
          const amount = store.PokerTables.getFormattedBalance(user.amount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, amount }
        })

        // Formatting total pot amount
        const totalPotAmount = store.PokerTables.getFormattedBalance(params.gameTotalPotAmount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
        const hideTotalPot = params.gameTotalPotAmount === 0

        // Setting seats with no player to cross or empty icon
        blocks.commonValues.current && blocks.commonValues.current.setCurrentUserSeated(params.userSeated)
        blocks.commonValues.current && blocks.commonValues.current.setTourney(gameState.state?.isTourney)
        blocks.commonValues.current && blocks.commonValues.current.setZoomGame(gameState.state?.isZoomGame)
        blocks.commonValues.current && blocks.commonValues.current.setAnonymousTable(gameState.state?.gameAnonymous)
        blocks.commonValues.current && blocks.commonValues.current.setPLO6(gameState.state?.gameNumberOfCards === 6)

        if (gameState.state?.isTourney) {
          blocks.bountyChips.current && blocks.bountyChips.current.hide()
          modals.bounty.current && modals.bounty.current.setTournamentName(params.gameName)
        }

        if (blocks.moveChips.current) {
          blocks.moveChips.current.currentPots.current = [...params.gamePots]
          blocks.moveChips.current.currentPotsRit.current = [...params.gamePotsRit]
          blocks.moveChips.current.currentChipsArr.current = [...params.gameChips]
        }
        Logger.log(`Game started - ${table.c?.seatConfirmEventReceived} - ${params.isZoomGame}`)
        if (params.isZoomGame && seats.length > 1) {
          Logger.log(`PreviousSeatId - 1 - ${table.c?.previousUserSeatId}`)
          const currentUserData = seats.find(user => user.seatId === params.userSeatId)
          Logger.log(currentUserData, 'currentUserData')

          if (table.c?.previousUserSeatId !== null) {
            // Already shifting table position above
            blocks.player.current && blocks.player.current.hide(null, table.c?.previousUserSeatId)
            blocks.player.current && blocks.player.current.show(null, currentUserData, gameState.state.userNotes)
          }

          const _seats = seats.filter(user => user.seatId !== params.userSeatId)
          blocks.player.current && blocks.player.current.showMultiple(time, _seats, gameState.state.userNotes, true)
          if (table.c?.previousUserSeatId !== params.userSeatId) {
            table.c.previousUserSeatId = params.userSeatId
          }
          table.c?.setSeatAnimShown(true)
        } else {
          Logger.log(`PreviousSeatId - 2  --------> ${table.c?.previousUserSeatId}`)
          if (table.c?.previousUserSeatId !== params.userSeatId) {
            table.c.previousUserSeatId = params.userSeatId
          }
          Logger.log(`After setting PreviousSeatId --------> ${table.c?.previousUserSeatId}`)

          blocks.player.current && blocks.player.current.init(null, seats, gameState.state.userNotes, true)
        }
        blocks.dealCards.current && blocks.dealCards.current.dealCards(null, seats, params.userSeatId, theme.frontCardType, theme.backCardType)
        blocks.openCards.current && blocks.openCards.current.open(null, params.openCards, theme.frontCardType, theme.backCardType)
        blocks.moveChips.current && blocks.moveChips.current.updateTotalPotAmount(totalPotAmount, hideTotalPot)
        blocks.moveChips.current && blocks.moveChips.current.updatePotsAmounts(null, { pots, potsRit })
        blocks.moveChips.current && blocks.moveChips.current.betChips(null, userChips)
        if (params.dealSeatId > -1) {
          blocks.dealer.current && blocks.dealer.current.show(null, params.dealSeatId)
        }
        blocks.details.current && blocks.details.current.setData(params)

        table.getPlayerStats(gameState.state?.isTourney, params.userSeats.map(user => user.userId))

      } else if (event === 'table-reset' || event === 'table-connect' || syncTable) {
        let resetTime = time
        flipCardResp = []

        if (event === 'table-connect' || syncTable) {
          resetTime = null
          blocks.openCards.current && blocks.openCards.current.reset(null)
          modals.dealAction.current && modals.dealAction.current.hide()
          modals.deal.current && modals.deal.current.hide()
        } else {
          blocks.openCards.current && blocks.openCards.current.reset(0)
        }
        blocks.dealCards.current && blocks.dealCards.current.resetCards(resetTime)
        blocks.moveChips.current && blocks.moveChips.current.reset()
        blocks.player.current && blocks.player.current.clean(false, false, true)
        blocks.dealCards.current && blocks.dealCards.current.resetPercentage()
        blocks.handStrength.current && blocks.handStrength.current.hide()
        blocks.rit.current && blocks.rit.current.hide()
        blocks.winner.current && blocks.winner.current.reset()
        blocks.timing.current && blocks.timing.current.hide()
        !gameState.state?.isZoomGame && blocks.timing.current && blocks.timing.current.hideExtraTimer()
        modals.handStrengthMeter.current && modals.handStrengthMeter.current.reset()
        modals.advanceAction.current && modals.advanceAction.current.hide()

        if (prvHandId) {
          gameState.setState(table.roomId, { lastGameResetHandId: prvHandId })
        }
        if (syncTable) { table.initialize() } // Sending initRequest again here, because we missed last 'table-reset' event

      } else if (event === 'table-spinner-timing-show') {
        const selfTimer = params.spinnerInfo.turnSeatId === gameState.state?.userSeatId
        if (selfTimer) {
          vibrate()
          play('playerTurn').then(() => {})
        }
        blocks.timing.current && blocks.timing.current.show(time, params.spinnerInfo.turnSeatId, params.spinnerInfo.timerTime, params.isExtraTimer, selfTimer, play)
      } else if (event === 'table-spinner-timing-hide') {
        blocks.timing.current && blocks.timing.current.hide()
      } else if (event === 'table-spinner-timing-stop') {
        blocks.timing.current && blocks.timing.current.stop(params.seatId)
      } else if (event === 'table-dealer-show') {
        blocks.dealer.current && blocks.dealer.current.show(time, params.dealSeatId)
      } else if (event === 'table-dealer-hide') {
        blocks.dealer.current && blocks.dealer.current.hide(time)
      } else if (event === 'table-player-show') {
        if (params.userSeated) {
          blocks.commonValues.current && blocks.commonValues.current.setCurrentUserSeated(true)
        }

        const stake = store.PokerTables.getFormattedBalance(params.joinSeat.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
        const joinSeat = { ...params.joinSeat, stake }

        blocks.player.current && blocks.player.current.show(time, joinSeat, gameState.state.userNotes)

        table.getPlayerStats(gameState.state?.isTourney, [params.joinSeat.userId])
      } else if (event === 'table-player-status') {
        ['fold', 'check'].includes(params.status) && play(params.status)

        if (params.status === 'waitingForBlinds') {
          // Here we have put check because we cannot limit this event at connector
          // and this event applies only to users which are in the game.
          const user = gameState.state?.userSeats.find(user => user.seatId === params.seatId && user.cards.length)
          !user && blocks.player.current && blocks.player.current.status(time, params.seatId, params.status)
        } else {
          blocks.player.current && blocks.player.current.status(time, params.seatId, params.status)
        }
      } else if (event === 'table-player-hide') {
        if (params.userWasSeated) {
          blocks.commonValues.current && blocks.commonValues.current.setCurrentUserSeated(false)
        }

        blocks.player.current && blocks.player.current.hide(time, params.seatId)
      } else if (event === 'table-player-init') {
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, stake }
        })

        blocks.player.current && blocks.player.current.init(null, seats, gameState.state.userNotes)
      } else if (event === 'table-player-init-clear') {
        const shiftSeatId = params.userSeatId !== -1 ? params.userSeatId : 0
        points.shiftSeats(shiftSeatId, 0, true, true)
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, stake }
        })

        blocks.player.current && blocks.player.current.init(null, seats, gameState.state.userNotes, true)
      } else if (event === 'table-player-update') {
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, stake }
        })

        blocks.player.current && blocks.player.current.update(time, seats)
      } else if (event === 'table-zoom-players-show') {
        Logger.error('Executing table-zoom-players-show 1', {
          gameBigBlind: gameState
            .state?.gameBigBlind,
          isTourney: gameState
            .state?.isTourney,
        })
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, stake }
        })
        Logger.error('Executing table-zoom-players-show 2', seats)

        const currentUserData = seats.find(user => user.seatId === params.userSeatId)
        Logger.error('Executing table-zoom-players-show 3', currentUserData)

        if (params.previousUserSeatId !== null) {
          Logger.error('Executing table-zoom-players-show 4 -> hiding emoji ')
          blocks.emoji.current && blocks.emoji.current.hide()
          Logger.error('Executing table-zoom-players-show 5 -> hiding throwObject ')
          blocks.throwObjects.current && blocks.throwObjects.current.hide()
          Logger.error('Executing table-zoom-players-show 6 -> shifting ')
          points.shiftSeats(params.userSeatId, 0, true, true)
          Logger.error('Executing table-zoom-players-show 7 -> Hiding current user ')
          blocks.player.current && blocks.player.current.hide(null, params.previousUserSeatId)
          Logger.error('Executing table-zoom-players-show 8 -> Showing current user ')
          blocks.player.current && blocks.player.current.show(null, currentUserData, gameState.state.userNotes)
        }

        const otherUserSeats = seats.filter(user => user.seatId !== params.userSeatId)
        Logger.error('Executing table-zoom-players-show 9 -> show multiple', otherUserSeats)
        blocks.player.current && blocks.player.current.showMultiple(time, otherUserSeats, gameState.state.userNotes, true)

      } else if (event === 'table-zoom-players-hide') {
        Logger.error('Executing table-zoom-players-hide', params.seatIds)
        if (params.userWasSeated) {
          blocks.commonValues.current && blocks.commonValues.current.setCurrentUserSeated(false)
        }

        blocks.player.current && blocks.player.current.hideMultiple(time, params.seatIds)
      } else if (event === 'table-player-balance') {

        const userChips = params.betChipsInfo.map(user => {
          const balance = store.PokerTables.getFormattedBalance(user.balance, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, balance }
        })

        blocks.player.current && blocks.player.current.balance(userChips)
      } else if (event === 'table-player-clean') {
        blocks.player.current && blocks.player.current.clean(true, false, false)
      } else if (event === 'table-player-extra-timer-show') {
        blocks.timing.current && blocks.timing.current.showExtraTimer(params.availableExtraTime)
      } else if (event === 'table-player-extra-timer-hide') {
        blocks.timing.current && blocks.timing.current.hideExtraTimer()
      } else if (event === 'table-player-update-balance') {
        const userChips = params.betChipsInfo.map(betChipUser => {
          const userCurrentBalance = gameState.state?.userSeats.find(user => user.seatId === betChipUser.seatId)?.stake || 0
          const balance = store.PokerTables.getFormattedBalance(betChipUser.balance + userCurrentBalance, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...betChipUser, balance }
        })

        blocks.player.current && blocks.player.current.balance(userChips)
      } else if (event === 'table-move-chips-bet-chips') {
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
          const amount = store.PokerTables.getFormattedBalance(user.amount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, amount }
        })

        blocks.moveChips.current && blocks.moveChips.current.betChips(time, userChips)
      } else if (event === 'table-move-chips-win-chips') {
        play('chipDistribution').then(() => {})
        blocks.moveChips.current && blocks.moveChips.current.winChips(0, params.winnerInfo)
      } else if (event === 'table-move-chips-collect-chips') {
        blocks.moveChips.current.currentChipsArr.current = []
        play('chipCollection').then(() => {})
        blocks.moveChips.current && blocks.moveChips.current.collectChips(time)
      } else if (event === 'table-move-chips-update-pot-amounts') {
        blocks.moveChips.current.currentPots.current = params.gamePots ? [...params.gamePots] : []
        blocks.moveChips.current.currentPotsRit.current = params.gamePotsRit ? [...params.gamePotsRit] : []
        const pots = params.gamePots ? [...params.gamePots].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind, gameState.state?.isTourney)) : []
        const potsRit = params.gamePotsRit ? [...params.gamePotsRit].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind, gameState.state?.isTourney)) : []

        blocks.moveChips.current && blocks.moveChips.current.updatePotsAmounts(time, { pots, potsRit })
      } else if (event === 'table-move-chips-update-total-pot-amount') {
        const totalPotAmount = store.PokerTables.getFormattedBalance(params.gameTotalPotAmount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
        const hideTotalPot = params.gameTotalPotAmount === 0
        blocks.moveChips.current && blocks.moveChips.current.updateTotalPotAmount(totalPotAmount, hideTotalPot)
      } else if (event === 'table-chat-bubble-show' && !store.PokerTables.isChatBubbleHidden && !store.PokerTables.isChatMuteAll) {
        // For Voice
        const message = params.chatMessage.path ? `Voice Message ${params.chatMessage.voiceDuration}s` : params.chatMessage.message
        blocks.chatBubble.current && blocks.chatBubble.current.show(params.chatMessage.seatId, message)
      } else if (event === 'table-emoji-show') {
        if (params.showOnAllPlayers && gameState.state?.isTourney) {
          gameState.state && gameState.state.userSeats.forEach(user => {
            blocks.emoji.current && blocks.emoji.current.show(user.seatId, params.emojiId, params.emojiSeatId === gameState.state.userSeatId)
          })
        } else {
          blocks.emoji.current && blocks.emoji.current.show(params.emojiSeatId, params.emojiId, params.emojiSeatId === gameState.state.userSeatId)
        }
      } else if (event === 'table-winner-show') {
        const winners = [...params.winnerInfo]
        params.winnerInfo = winners.map(winner => {
          winner.winnerProfit = store.PokerTables.getFormattedBalance(winner.winnerProfit, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return winner
        })
        blocks.winner.current && blocks.winner.current.show(time, params.winnerInfo)
      } else if (event === 'table-deal-cards-open-cards') {
        blocks.player.current && blocks.player.current.clean(false, true, false)
        if (flipCardResp.length !== params.userCards.length) {
          flipCardResp = [...params.userCards]
          play('flipCard').then(() => {})
        }
        blocks.dealCards.current && blocks.dealCards.current.openCards(time, params.userCards, gameState.state?.userSeatId, theme.frontCardType)
      } else if (event === 'table-deal-cards-deal-cards') {
        play('cardsDeal').then(() => {})
        const setTableTabCards = () => {
          sharedComponents.tabs.current && sharedComponents.tabs.current.showTabCards(currentTableIndex.current, params.userCards, 75)
        }

        blocks.dealCards.current && blocks.dealCards.current.dealCards(time, params.userSeats, params.userSeatId, theme.frontCardType, theme.backCardType, true, setTableTabCards)
      } else if (event === 'table-deal-cards-remove-cards') {
        blocks.dealCards.current && blocks.dealCards.current.removeCards(time, params.seatId)
      } else if (event === 'table-deal-cards-dim-cards') {
        blocks.dealCards.current && blocks.dealCards.current.dimCards(time, params.seatId)
      } else if (event === 'table-open-cards-open') {

        const numberOfCards = params.openCards.length

        if (numberOfCards === 5) play('river').then(() => {})
        else if (numberOfCards === 4) play('turn').then(() => {})
        else play('flop').then(() => {})

        const displayHandStrength = () => { // Passing this as a callback so that hand strength will only update after table card animation completes
          if (!table?.newGameEngine) {
            if (params.handStrength) {
              blocks.handStrength.current && blocks.handStrength.current.show(params.handStrength)
              modals.handStrengthMeter.current && modals.handStrengthMeter.current.update(params.handStrength)
            } else {
              blocks.handStrength.current && blocks.handStrength.current.hide()
              modals.handStrengthMeter.current && modals.handStrengthMeter.current.reset()
            }
          }
        }

        blocks.openCards.current && blocks.openCards.current.open(time, params.openCards, theme.frontCardType, theme.backCardType, displayHandStrength)

      } else if (event === 'table-shift-seats') {
        points.shiftSeats(params.userSeatId, DURATION_BLOCKS.SHIFT_SEATS)
      } else if (event === 'table-player-hand-strength-show') {
        blocks.handStrength.current && blocks.handStrength.current.show(params.handStrength)
      } else if (event === 'table-player-hand-strength-hide') {
        blocks.handStrength.current && blocks.handStrength.current.hide()
      } else if (event === 'table-rit-show') {
        blocks.rit.current && blocks.rit.current.show()
      } else if (event === 'table-rit-hide') {
        blocks.rit.current && blocks.rit.current.hide()
      } else if (event === 'table-win-percentage') {
        const winPercentagesInfo = {}
        if (table?.newGameEngine) {
          for (const seatId in params.winPercentages) {
            const userInfo = gameState.state.userSeats.find(user => user.seatId === Number(seatId))
            if (userInfo) winPercentagesInfo[seatId] = String(params.winPercentages[seatId])
          }
        } else {
          for (const user in params.winPercentages) {
            const userInfo = gameState.state.userSeats.find(seat => seat.userId === Number(user))
            if (userInfo) winPercentagesInfo[userInfo.seatId] = String(params.winPercentages[user])
          }
        }
        blocks.dealCards.current && blocks.dealCards.current.showPercentage(winPercentagesInfo, time)
      } else if (event === 'table-top-up-show-status') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.REQUESTED,
          error: `${params.topUpMessage}`,
        }, { translate: false })
      } else if (event === 'table-rebuy-status') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.REQUESTED,
          error: `${params.reBuyMessage}`,
        }, { translate: false })
      } else if (event === 'table-add-on-status') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.REQUESTED,
          error: `${params.addOnMessage}`,
        }, { translate: false })
      } else if (event === 'table-user-update-player-notes') {
        const { userSeats = [] } = gameState.state
        const table = store.PokerTables.activeTable
        const currentUser = table.newGameEngine ? userSeats.find(seat => seat.username === params.userName) : userSeats.find(seat => seat.userId === params.userId)
        blocks.player.current && blocks.player.current.updateBorder(currentUser?.seatId, params)
      } else if (event === 'table-set-user-avatar') {
        if (table.userSeated && gameState.state?.userSeats) {
          const currentUser = gameState.state.userSeats.find(seat => seat.seatId === gameState.state.userSeatId)
          if (currentUser) currentUser.avatarId = params // Updating avatarId in game state also
          blocks.player.current && blocks.player.current.updateAvatar({
            seatId: gameState.state.userSeatId,
            avatarId: params,
          })
        }
      } else if (event === 'table-bounty-show') {
        const bountyChipsArr = params.seats.map(seat => {
          const bountyAmount = convertNumberToCommasKLC(
            seat.bountyAmount,
            true,
            false,
            true,
          )
          return { ...seat, bountyAmount }
        })
        blocks.bountyChips.current && blocks.bountyChips.current.show(bountyChipsArr)
      } else if (event === 'table-bounty-hide-chip') {
        blocks.bountyChips.current && blocks.bountyChips.current.hideChip(params.seatId)
      } else if (event === 'table-player-hand-strength-meter-show') {
        if (store.PokerTables.isShowHandStrengthSelected) {
          modals.handStrengthMeter.current && modals.handStrengthMeter.current.show(params.handStrength)
        }
      } else if (event === 'table-player-hand-strength-meter-hide') {
        modals.handStrengthMeter.current && modals.handStrengthMeter.current.hide()
      } else if (event === 'table-player-hand-strength-meter-update') {
        if (store.PokerTables.isShowHandStrengthSelected) {
          modals.handStrengthMeter.current && modals.handStrengthMeter.current.update(params.handStrength)
        }
      }

      // -------------------------------------- Modals Events ------------------------------------- //

      else if (event === 'table-player-action-show') {
        if (params.userStatus === 'none') {
          modals.raiseAction.current && modals.raiseAction.current.hide()
        }
        if (modals.raiseAction.current && !modals.raiseAction.current.isRaiseActionVisible()) {
          modals.playerAction.current && modals.playerAction.current.show(params)
        }
        modals.raiseAction.current && modals.raiseAction.current.setData(params)
      } else if (event === 'table-zoom-game-user-action') {
        if (!params.actionIdList || (params.actionIdList.length === 1 && params.actionIdList.includes(3))) {
          modals.advanceAction.current && modals.advanceAction.current.hideZoomAction()
        }
        const stake = gameState.state.userSeats.find(user => user.seatId === gameState.state.userSeatId)?.stake || 0
        if (!gameState.state.isSitOut && stake > 0) { // Checking if user has gone all in then do not show advance buttons, this implementation should be shifted to backend
          modals.advanceAction.current && modals.advanceAction.current.showZoomGameActions(params)
        }
      } else if (event === 'table-player-action-hide') {
        modals.playerAction.current && modals.playerAction.current.hide()
        modals.raiseAction.current && modals.raiseAction.current.hide()
      } else if (event === 'table-player-advance-action-show') {
        const stake = gameState.state.userSeats.find(user => user.seatId === gameState.state.userSeatId)?.stake || 0
        if (!gameState.state.isSitOut && stake > 0) { // Checking if user has gone all in then do not show advance buttons, this implementation should be shifted to backend
          modals.advanceAction.current && modals.advanceAction.current.show(params)
        }
      } else if (event === 'table-player-advance-action-hide') {
        modals.advanceAction.current && modals.advanceAction.current.hide()
        modals.raiseAction.current && modals.raiseAction.current.hide()
      } else if (event === 'table-zoom-game-advance-action-hide') {
        modals.advanceAction.current && modals.advanceAction.current.hideAdvanceActions()
      } else if (event === 'table-player-advance-action-reset-checkbox') {
        modals.advanceAction.current && modals.advanceAction.current.reset()
      } else if (event === 'table-tourney-message-show') {
        const isSng = gameState.state?.isSng
        if (isSng && params.gameTableMessagesDetails) {
          const messageId = params.gameTableMessagesDetails?.id
          if (messageId === 304) {
            params.gameTableMessagesDetails.message = translate(`sitAndGo.sitAndGoFinished`)
          } else if (messageId === 310) {
            params.gameTableMessagesDetails.headerLabel = translate(`sitAndGo.sitAndGoCancelled`)
            params.gameTableMessagesDetails.message = translate(`sitAndGo.sitAndGoCancelledDesc`)
          } else if (messageId === 312) {
            params.gameTableMessagesDetails.headerLabel = translate(`sitAndGo.sitAndGoReschedule`)
            params.gameTableMessagesDetails.message = translate(`sitAndGo.sitAndGoRescheduleDesc`)
          } else if (messageId === 313) {
            params.gameTableMessagesDetails.headerLabel = translate(`sitAndGo.sitAndTimesUp`)
            params.gameTableMessagesDetails.message = translate(`sitAndGo.sitAndTimesUpDesc`)
          }
        }
        modals.tourneyMessage.current && modals.tourneyMessage.current.show(params.gameTableMessagesDetails)
      } else if (event === 'table-tourney-message-hide') {
        modals.tourneyMessage.current && modals.tourneyMessage.current.hide(params?.isFinalBubble)
      } else if (event === 'table-tourney-break-show') {
        modals.tourneyBreak.current && modals.tourneyBreak.current.show(params.gameTableMessagesDetails)
      } else if (event === 'table-tourney-break-hide') {
        modals.tourneyBreak.current && modals.tourneyBreak.current.hide()
      } else if (event === 'table-tourney-break-timer-set') {
        modals.tourneyBreak.current && modals.tourneyBreak.current.setTimer(params.tourneyBreakTimer)
      } else if (event === 'table-tourney-winner-show') {
        modals.bounty.current && modals.bounty.current.show(params.gameTourneyWinnerDetails)
      } else if (event === 'table-tourney-bounty-show') {
        modals.bounty.current && modals.bounty.current.show(params)
      } else if (event === 'table-add-on-action-show') {
        modals.addOnAction.current && modals.addOnAction.current.show()
      } else if (event === 'table-add-on-action-hide') {
        modals.addOnAction.current && modals.addOnAction.current.hide()
      } else if (event === 'table-add-on-modal-show') {
        modals.addOn.current && modals.addOn.current.show(params.gameAddOnDetails)
      } else if (event === 'table-add-on-modal-hide') {
        modals.addOn.current && modals.addOn.current.hide()
      } else if (event === 'table-rejoin-show') {
        modals.reJoin.current && modals.reJoin.current.show(params.isAutoSitout)
      } else if (event === 'table-rejoin-hide') {
        modals.reJoin.current && modals.reJoin.current.hide()
      } else if (event === 'table-post-blinds-show') {
        if (gameState.state?.userSeats.length > 2) {
          modals.postBlinds.current && modals.postBlinds.current.show(params)
        }
      } else if (event === 'table-post-blinds-hide') {
        modals.postBlinds.current && modals.postBlinds.current.hide()
      } else if (event === 'table-waiting-list-show') {
        // Sometime BE is not handling this case
        if (!gameState.state?.userSeated && gameState.state?.userSeatId === -1 && gameState.state?.userSeats.length === gameState.state?.gameNumberOfSeats) {
          modals.joinWaitingList.current && modals.joinWaitingList.current.show(params)
        }
      } else if (event === 'table-waiting-list-hide') {
        modals.joinWaitingList.current && modals.joinWaitingList.current.hide()
      } else if (event === 'table-rebuy-show') {
        modals.rebuy.current && modals.rebuy.current.show(params.gameReBuyDetails)
      } else if (event === 'table-rebuy-hide') {
        modals.rebuy.current && modals.rebuy.current.hide()
      } else if (event === 'table-common-message-show') {
        const topUpAction = () => {
          modals.commonMessage.current && modals.commonMessage.current.hide()
          sharedComponents.topUp.current && sharedComponents.topUp.current.show(gameState)
        }

        const zoomBuyIn = () => {
          modals.commonMessage.current && modals.commonMessage.current.hide()
          modals.zoomBuyIn.current && modals.zoomBuyIn.current.show(params.zoomBuyIn)
        }

        const leaveSeatAction = () => {
          if (table?.newGameEngine) {
            modals.commonMessage.current && modals.commonMessage.current.hide()
          } else {
            modals.commonMessage.current && modals.commonMessage.current.hide()
            table.c.leaveSeat(gameState.state?.userSeatId)
          }
        }
        params.gameTableMessagesDetails.topUpAction = params.zoomBuyIn ? zoomBuyIn : topUpAction
        params.gameTableMessagesDetails.leaveSeatAction = leaveSeatAction
        modals.commonMessage.current && modals.commonMessage.current.show(params.gameTableMessagesDetails)
      } else if (event === 'table-block-user') {
        modals.buyIn.current && modals.buyIn.current.hide()
        modals.commonMessage.current && modals.commonMessage.current.show(params)
      } else if (event === 'table-details-set-data') {
        blocks.details.current && blocks.details.current.setData(params)
      } else if (event === 'table-buy-in-open') {
        modals.buyIn.current && modals.buyIn.current.show(gameState, null, true, currentTableIndex)
      } else if (event === 'table-buy-in-hide') {
        modals.buyIn.current && modals.buyIn.current.hide()
      } else if (event === 'table-zoom-buy-in-open') {
        modals.zoomBuyIn.current && modals.zoomBuyIn.current.show(params)
      } else if (event === 'table-zoom-buy-in-hide') {
        modals.zoomBuyIn.current && modals.zoomBuyIn.current.hide(params.handleModal)
      } else if (event === 'table-deal-making-get-data') {
        const isDealMaking = gameState.state?.isDealMaking
        if (isDealMaking) {
          table.c.getDealMakingData(false)
        }
      } else if (event === 'table-deal-making-action-show') {
        modals.dealAction.current && modals.dealAction.current.show()
      } else if (event === 'table-deal-making-action-hide') {
        modals.dealAction.current && modals.dealAction.current.hide()
      } else if (event === 'table-deal-making-list-show') {
        modals.deal.current && modals.deal.current.show(params)
      } else if (event === 'table-deal-making-list-update') {
        modals.deal.current && modals.deal.current.updateData(params)
      } else if (event === 'table-deal-making-list-hide') {
        modals.deal.current && modals.deal.current.hide()
      } else if (event === 'table-deal-making-message-show') {
        const isSng = gameState.state?.isSng
        if (isSng && params) {
          const messageId = params?.id
          if (messageId === 323) {
            params.message = translate(`sitAndGo.tourneyFinishOnDealSuccessful`)
          } else if (messageId === 324) {
            params.message = translate(`sitAndGo.dealUnsuccessful`)
          }
        }
        modals.dealMessage.current && modals.dealMessage.current.show(params)
      } else if (event === 'table-deal-making-message-hide') {
        modals.dealMessage.current && modals.dealMessage.current.hide()
      } else if (event === 'table-player-tab-timer-show') {
        sharedComponents.tabs.current && sharedComponents.tabs.current.toggleTabTimer(currentTableIndex.current, true)
        table.setTableTabTimer(true)
      } else if (event === 'table-player-tab-timer-hide') {
        if (!gameState.state?.isBuyInOpen) {
          sharedComponents.tabs.current && sharedComponents.tabs.current.toggleTabTimer(currentTableIndex.current, false)
        }
        table.setTableTabTimer(false)
      } else if (event === 'table-player-tab-cards-show') {
        sharedComponents.tabs.current && sharedComponents.tabs.current.showTabCards(currentTableIndex.current, params.userCards, 75)
      } else if (event === 'table-player-tab-cards-hide') {
        sharedComponents.tabs.current && sharedComponents.tabs.current.hideTabCards(currentTableIndex.current, 75)
      } else if (event === 'table-chat-message') { // Confirm this logic
        const { userId } = store.AuthStore
        if ((userId === params.chatMessage.userId) ||
          (!store.PokerTables.isChatMuteAll && !(params.chatMessage.seatId === -1 && store.PokerTables.isSpectatorChatMuted))) {
          gameState.setState(table.roomId, { chatMessages: [params.chatMessage, ...gameState.state.chatMessages].slice(0, 20) })

          sharedComponents.chat.current && sharedComponents.chat.current.addMessage(gameState)
        }
      } else if (event === 'table-user-seated') {
        table.setUserSeated(params.userSeated)
      } else if (event === 'table-final-table') {
        const finalTableThemeId = gameState.state?.finalTableThemeId || 0
        sharedComponents.desk.current[currentTableIndex.current] && sharedComponents.desk.current[currentTableIndex.current].setNativeProps({ source: tableDesks[`tourneyDesk${finalTableThemeId}`] })
        sharedComponents.background.current[currentTableIndex.current] && sharedComponents.background.current[currentTableIndex.current].setNativeProps({ source: tableBackgrounds[`tourneyBackground${finalTableThemeId}`] })
      } else if (event === 'table-update-theme') {
        const { tableThemeId } = params
        sharedComponents.desk.current[currentTableIndex.current] && sharedComponents.desk.current[currentTableIndex.current].setNativeProps({ source: tableDesks[`tourneyDesk${tableThemeId}`] })
        sharedComponents.background.current[currentTableIndex.current] && sharedComponents.background.current[currentTableIndex.current].setNativeProps({ source: tableBackgrounds[`tourneyBackground${tableThemeId}`] })
      } else if (event === 'table-throw-objects-show') {
        blocks.throwObjects.current && blocks.throwObjects.current.show(params.fromSeatId, params.toSeatId, params.objectId)
      } else if (event === 'table-throw-objects-hide') {
        blocks.throwObjects.current && blocks.throwObjects.current.hide(params.seatId)
      } else if (event === 'table-throw-objects-message') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: `${params.message}`,
        }, { translate: false })
      } else if (event === 'table-closed-message') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: `${params.message}`,
        }, { translate: false })
      } else if (event === 'table-zoom-exit') {
        sharedComponents.menu.current && sharedComponents.menu.current.exitZoomTable()
      } else if (event === 'table-show-finding-opponents') {
        modals.findingOpponents.current && modals.findingOpponents.current.show()
      } else if (event === 'table-hide-finding-opponents') {
        modals.findingOpponents.current && modals.findingOpponents.current.hide()
      } else if (event === 'table-zoom-update-hand-id') {
        // modals.findingOpponents.current && modals.findingOpponents.current.updateHandId(params.message)
      } else if (event === 'table-player-zoom-fold') {
        // TODO: [AVNEET] Remove when tested (moved this logic to play when showing finding opponents modal)
        // play('zoomFastFold').then(() => {})
      } else if (event === 'table-closed') {
        modals.tourneyMessage.current && modals.tourneyMessage.current.show({
          hideMessage: false,
          message: translate(`tableTourneyMessages.tableClosed`)
        })
        table?.exit()
      }
    } catch (e) {
      Sentry.log(`Error in use game events roomId: ${table.roomId} - ${e} - ${JSON.stringify({ event, params })}`)
    }
  }, [table, gameState])

  return {
    handleMain
  }

}
