import { useCallback, useRef, useEffect } from 'react'
import { Logger } from '@baazi-games/rn-services-logger'

import { AppHaptics, AudioPlayer, convertNumberToCommasKLC, SoundType } from '@utils'
import { SNACKBAR_STATUS } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { RoomHandler, Sentry } from '@services'
import { translate } from '@translate'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { PlayerPoints, SeatShiftAnimationType } from './use-game-points'
// import { DURATION_BLOCKS } from '../poker-table-view-new.config'
import { useGameState } from '../../poker-table-main/poker-table-main-state'
// import { useGameState } from './use-game-state'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { tableDesks, tableBackgrounds } from '../assets'

const normalizeCard = (card) => card.includes('10') ? card.replace('10', 'T') : card

export const useGameEvents = (table: PokerTableView | PokerTableViewNew, points: PlayerPoints, blocks, modals, sharedComponents: SharedComponentsRef, tableIndex: number) => {

  const store = useStores()
  const currentTableIndex = useRef(tableIndex)
  const gameState = useGameState(table?.roomId)

  const potsRef = useRef([])
  const potsRitRef = useRef([])
  const chipsRef = useRef([])
  const currentUserSeatedRef = useRef<boolean>(false)

  const play = useCallback(async (sound: SoundType, force = false) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        await AudioPlayer.playSound(sound, force)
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

  const shiftSeats = useCallback(async (seatId: number, animationType = null) => {
    try {
      // table.setShiftSeats(1)
      await points.shiftSeats(seatId, animationType)
      // table.setShiftSeats(2)
    } catch (err) {
      Sentry.log(`Shift Seats: ${JSON.stringify({ err })}`)
    }
  }, [table])

  const statusUpdate = (seatId, status, animate = true) => {
    try {
      const player = blocks.player.current?.getByIndex(seatId)
      const playerSeat = player.getSeat()
      const playerStatus = player.getStatus()

      if (['fold', 'waitingForBlinds', 'sitOut'].includes(status)) {
        playerStatus.showBlackout(true, animate)
      } else {
        playerStatus.showBlackout(false, animate)
      }

      if (['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb', 'muck', 'waitingForRebuy'].includes(status)) {
        playerStatus.showExtraBadge(null, animate)
      }

      if (['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb', 'muck', 'waitingForBlinds', 'waitingForRebuy'].includes(status)) {
        playerStatus.showPlayerTurn(status, animate)
      } else if (['extraTime', 'disconnectedTime'].includes(status)) {
        playerStatus.showExtraBadge(status, animate)
      }

      if (['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb', 'muck', 'waitingForBlinds', 'waitingForRebuy', 'none'].includes(status)) {
        playerStatus.showSitout(false, animate)
      }

      if (['none', 'empty', 'reserved'].includes(status)) {
        if ((currentUserSeatedRef.current && status === 'none') || gameState.state?.isTourney || gameState.state?.isZoomGame) {
          playerSeat.setType('empty')
        } else {
          playerSeat.setType(status, animate)
        }
        playerSeat.setVisibility(true, animate)
      } else if (['sitOut'].includes(status)) {
        playerStatus.showSitout(true, animate)
      }
    } catch (error) {
      console.log('Error Status Update', error)
    }
  }

  const statusClean = (roundResp = false, flipResp = false, animate = true) => {
    blocks.player.current.getAll().forEach(async (player) => {
      const playerStatus = player.getStatus()
      const variables = playerStatus.getVariables()

      if (flipResp && ['fold', 'muck'].includes(variables.playerTurnValue.current)) {
        return null
      }

      if (roundResp && ['fold', 'allin'].includes(variables.playerTurnValue.current)) {
        return null
      }

      if (variables.sitoutProgress.value || ['waitingForBlinds', 'fold'].includes(variables.playerTurnValue.current)) {
        playerStatus.showBlackout(false, animate)
      }

      if (variables.playerTurnValue.current !== 'waitingForBlinds') {
        playerStatus.showPlayerTurn(null, animate)
      }

      if (variables.extraBadgeValue.current) {
        playerStatus.showExtraBadge(null, animate)
      }

      if (variables.sitoutProgress.value) {
        playerStatus.showSitout(false, animate)
      }

    })
  }

  const setPlayerSeatEmpty = (showEmpty: boolean) => {
    blocks.player.current.getAll().forEach((player) => {
      player.getSeat().setType(showEmpty ? 'empty' : 'none')
    })
  }

  useEffect(() => {
    requestAnimationFrame(() => {
      const usersBalance = gameState.state?.userSeats.map(user => {
        const balance = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
        return { seatId: user.seatId, balance }
      })

      if (blocks.bankChips.current && blocks.userChips.current) {
        const userChips = chipsRef.current.map(user => {
          const amount = store.PokerTables.getFormattedBalance(user.amount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, amount }
        })
        const potsInfo = {
          pots: [...potsRef.current].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind, gameState.state?.isTourney)),
          potsRit: [...potsRitRef.current].map(potRit => store.PokerTables.getFormattedBalance(potRit, gameState.state?.gameBigBlind, gameState.state?.isTourney))
        }
        const totalPotAmount = store.PokerTables.getFormattedBalance(gameState.state?.gameTotalPotAmount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
        const hideTotalPot = gameState.state?.gameTotalPotAmount === 0

        blocks.bankChips.current.updateTotalPotAmount(totalPotAmount, hideTotalPot)
        blocks.bankChips.current.updatePotsAmounts(true, potsInfo)
        blocks.userChips.current.betChips(true, userChips)
      }

      //  blocks.player.current?.balance(usersBalance)
      usersBalance.forEach(({ seatId, balance }) => {
        blocks.player.current && blocks.player.current.getByIndex(seatId).setBalance(balance)
      })
    })
  }, [store.PokerTables.isBBTourneySelected, store.PokerTables.isBBCashGameSelected, gameState.state?.gameBigBlind])

  useEffect(() => {
    requestAnimationFrame(() => {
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
          sharedComponents.desk.current[currentTableIndex.current] && sharedComponents.desk.current[currentTableIndex.current]?.setNativeProps({ source: tableDesks[deskType] })

          // Updating Background image
          sharedComponents.background.current[currentTableIndex.current] && sharedComponents.background.current[currentTableIndex.current]?.setNativeProps({ source: tableBackgrounds[backgroundType] })
        }

        // Updating table and deal cards front and back
        blocks.openCards.current?.updateCards(frontCardType, backCardType)
        blocks.dealCards.current?.updateCards(frontCardType, backCardType)
      }
    })
  }, [store.PokerTables.pokerTableSettings.currentTheme])

  useEffect(() => {
    requestAnimationFrame(() => {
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
    })
  }, [tableIndex])

  let flipCardResp = []

  const handleMain = useCallback(async (event: string, params: any) => {

    // Prevent crashing on exiting table
    if (!table.isAlive) return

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
            if (gameState.state?.lastGameResetHandId !== gameState.state.gameHandId) { // Checking if last table-reset is called or not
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
          blocks.emoji?.current?.getAll().forEach(emoji => emoji.hide())
          blocks.chatBubble.current?.getAll().forEach(bubble => bubble.hide())
          blocks.dealCards.current.resetPercentage()
          await shiftSeats(shiftSeatId)

          // Formatting users balances
          const seats = params.userSeats.map(user => {
            const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
            return { ...user, stake }
          })
          // blocks.commonValues.current?.setZoomGame(params.isZoomGame)
          // blocks.player.current?.init(null, seats, gameState.state.userNotes, true)
          if (
            currentUserSeatedRef.current ||
            gameState.state?.isTourney ||
            gameState.state?.isZoomGame
          ) {
            setPlayerSeatEmpty(true)
          } else {
            setPlayerSeatEmpty(false)
          }
          points.seats.forEach((_, seatId) => {
            if (!seats.find(user => user.seatId === seatId)) {
              const player = blocks.player.current?.getByIndex(seatId)
              player.setVisibility(false, false)
              player.getSeat().setVisibility(true, false)
            }
          })

          seats.forEach(user => {
            const player = blocks.player.current?.getByIndex(user.seatId)
            player.setUsername(user.username)
            player.setBalance(user.stake)
            player.setAvatar(user.avatarId)
            player.getSeat().setVisibility(true, false)
            player.setVisibility(true, false)
            statusUpdate(user.seatId, user.state, false)
          })
          return
        }

        // Set player seat rotation.
        const shiftSeatId = params.userSeatId !== -1 ? params.userSeatId : 0
        blocks.emoji?.current?.getAll().forEach(emoji => emoji.hide())
        blocks.chatBubble.current?.getAll().forEach(bubble => bubble.hide())
        blocks.dealCards.current.resetPercentage()
        await shiftSeats(shiftSeatId)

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
        // if (blocks.commonValues.current) {
        //   blocks.commonValues.current.setCurrentUserSeated(params.userSeated)
        //   blocks.commonValues.current.setTourney(gameState.state?.isTourney)
        //   blocks.commonValues.current.setZoomGame(gameState.state?.isZoomGame)
        //   blocks.commonValues.current.setAnonymousTable(gameState.state?.gameAnonymous)
        //   blocks.commonValues.current.setPLO6(gameState.state?.gameNumberOfCards === 6)
        // }

        currentUserSeatedRef.current = params.userSeated

        if (gameState.state?.isTourney) {
          blocks.bountyChips.current?.getAll().forEach((chip) => chip.hide())
          blocks.player.current?.getAll().forEach((player) => player.getBountyChip().hide())
          modals.bounty.current?.setTournamentName(params.gameName)
        }

        potsRef.current = [...params.gamePots]
        potsRitRef.current = [...params.gamePotsRit]
        chipsRef.current = [...params.gameChips]

        if (params.isZoomGame && seats.length > 1) {
          const currentUserData = seats.find(user => user.seatId === params.userSeatId)

          if (table.c?.previousUserSeatId !== null) {
            // Already shifting table position above
            // blocks.player.current?.hide(null, table.c?.previousUserSeatId)
            // blocks.player.current?.show(null, currentUserData, gameState.state.userNotes)
            if (
              currentUserSeatedRef.current ||
              gameState.state?.isTourney ||
              gameState.state?.isZoomGame
            ) {
              setPlayerSeatEmpty(true)
            } else {
              setPlayerSeatEmpty(false)
            }

            const previousPlayer = blocks.player.current?.getByIndex(table.c?.previousUserSeatId)
            previousPlayer.setVisibility(false, false)
            previousPlayer.getSeat().setVisibility(true, false)

            const player = blocks.player.current?.getByIndex(currentUserData.seatId)
            player.setUsername(currentUserData.username)
            player.setBalance(currentUserData.stake)
            player.setAvatar(currentUserData.avatarId)
            player.getSeat().setVisibility(false, false)
            player.setVisibility(true, false)
            statusUpdate(currentUserData.seatId, currentUserData.state, false)
          }

          const _seats = seats.filter(user => user.seatId !== params.userSeatId)

          // blocks.player.current?.showMultiple(time, _seats, gameState.state.userNotes, true)
          if (
            gameState.state?.isZoomGame
          ) {
            setPlayerSeatEmpty(true)
          }

          _seats.forEach(user => {
            const player = blocks.player.current?.getByIndex(user.seatId)
            player.setUsername(user.username)
            player.setBalance(user.stake)
            player.setAvatar(user.avatarId)
            player.getSeat().setVisibility(true, false)
            player.setVisibility(true, false)
            statusUpdate(user.seatId, user.state, false)
          })
          if (table.c?.previousUserSeatId !== params.userSeatId) {
            table.c.previousUserSeatId = params.userSeatId
          }
          (table.c as RoomHandler).setSeatAnimShown(true)
        } else {
          if (table.c?.previousUserSeatId !== params.userSeatId) {
            table.c.previousUserSeatId = params.userSeatId
          }

          // blocks.player.current?.init(null, seats, gameState.state.userNotes, true)
          if (currentUserSeatedRef.current ||
            gameState.state?.isTourney ||
            gameState.state?.isZoomGame
          ) {
            setPlayerSeatEmpty(true)
          } else {
            setPlayerSeatEmpty(false)
          }

          points.seats.forEach((_, seatId) => {
            if (!seats.find(user => user.seatId === seatId)) {
              const player = blocks.player.current?.getByIndex(seatId)
              player.setVisibility(false, false)
              player.getSeat().setVisibility(true, false)
            }
          })

          seats.forEach(user => {
            const player = blocks.player.current?.getByIndex(user.seatId)
            player.setUsername(user.username)
            player.setBalance(user.stake)
            player.setAvatar(user.avatarId)
            player.getSeat().setVisibility(false, false)
            player.setVisibility(true, false)
            statusUpdate(user.seatId, user.state, false)
          })

        }

        const userSeats = seats.filter((seat: any) => seat.cards.length > 0 && (params.userSeatId === seat.seatId || seat.state !== 'fold'))
        const openCards = params.openCards.map(normalizeCard)

        blocks.dealCards.current?.dealCards(false, userSeats, params.userSeatId)
        blocks.openCards.current?.open(false, openCards, theme.frontCardType, theme.backCardType)
        blocks.bankChips.current?.updateTotalPotAmount(totalPotAmount, hideTotalPot)
        blocks.bankChips.current?.updatePotsAmounts(false, { pots, potsRit })
        blocks.userChips.current?.betChips(false, userChips)

        if (params.dealSeatId > -1) {
          blocks.dealer.current?.getByIndex().show(false, params.dealSeatId)
        }
        blocks.details.current?.setData(params)

        table.getPlayerStats(gameState.state?.isTourney, params.userSeats.map(user => user.userId))

      } else if (['table-reset', 'table-connect', 'table-closed'].includes(event) || syncTable) {
        let resetTime = time
        flipCardResp = []

        if (event === 'table-connect' || syncTable) {
          resetTime = null
          blocks.openCards.current?.reset(false)
          modals.dealAction.current?.hide()
          modals.deal.current?.hide()
        } else {
          blocks.openCards.current?.reset(true)
        }
        blocks.dealCards.current?.resetCards(false)
        blocks.userChips.current?.reset()
        blocks.bankChips.current?.reset()
        // blocks.player.current?.clean(false, false, true)
        statusClean(false, false, true)
        blocks.dealCards.current.resetPercentage()
        blocks.handStrength.current?.hide()
        blocks.rit.current?.hide()
        // blocks.winner.current?.hide()
        points.winners.forEach((point, winnerIndex) => {
          blocks.winner.current.getByIndex(winnerIndex).hide(true)
        })
        blocks.timing.current?.getByIndex().hide()
        // !gameState.state?.isZoomGame && blocks.timing.current?.getByIndex().hideExtraTimer()
        modals.handStrengthMeter.current?.reset()
        modals.hideAllActions()

        if (prvHandId) gameState.setState(table.roomId, { lastGameResetHandId: prvHandId })
        if (syncTable) table.initialize() // Sending initRequest again here, because we missed last 'table-reset' event

        if (event === 'table-closed') {
          // blocks.player.current?.init(null, [], [], true)
          points.seats.forEach((_, seatId) => {
            const player = blocks.player.current?.getByIndex(seatId)
            player.setVisibility(false, false)
            player.getSeat().setVisibility(true, false)
          })
          table?.setTableClosed(true)
          modals.tourneyMessage.current?.show({ hideMessage: false, message: translate(`tableTourneyMessages.tableClosed`) })
          sharedComponents.tabs.current?.hideTabCards(currentTableIndex.current, null)
          sharedComponents.tabs.current?.toggleTabTimer(currentTableIndex.current, false, 0)
          // blocks.timing.current?.hideExtraTimer()
          blocks.timeExtra.current?.hide(true)
          modals.handStrengthMeter.current?.hide()
          blocks.dealer.current?.getByIndex().hide(true)
          modals.reJoin.current?.hide()
          modals.zoomBuyIn.current?.hide()
          modals.findingOpponents.current?.hide()
        }

      } else if (event === 'table-spinner-timing-show') {
        const selfTimer = params.spinnerInfo.turnSeatId === gameState.state?.userSeatId
        if (selfTimer) {
          vibrate()
          play('playerTurn').then(() => {})
        }
        // blocks.timing.current?.show(time, params.spinnerInfo.turnSeatId, params.spinnerInfo.timerTime, params.isExtraTimer, selfTimer, play)
        blocks.timing.current?.getByIndex().show(true, params.spinnerInfo.turnSeatId, params.spinnerInfo.timerTime * 1000)
        blocks.timing.current?.getByIndex().tick(function(currentTime) {

          if (selfTimer && currentTime === 5)
            play('timeEnding', true).then(() => {})

          if (selfTimer && sharedComponents.tabs.current)
            sharedComponents.tabs.current.setTabTimer(tableIndex, currentTime)

          if (selfTimer && params.isExtraTimer)
            blocks.timeExtra.current?.tick(currentTime)

        })

      } else if (event === 'table-spinner-timing-hide') {
        blocks.timing.current?.getByIndex().hide()
      } else if (event === 'table-spinner-timing-stop') {
        // blocks.timing.current?.stop(params.seatId)
        blocks.timing.current?.getByIndex().hide()
      } else if (event === 'table-dealer-show') {
        blocks.dealer.current?.getByIndex().show(true, params.dealSeatId)
      } else if (event === 'table-dealer-hide') {
        blocks.dealer.current?.getByIndex().hide(true)
      } else if (event === 'table-player-show') {
        if (params.userSeated) {
          // blocks.commonValues.current?.setCurrentUserSeated(true)
          currentUserSeatedRef.current = true
        }

        const stake = store.PokerTables.getFormattedBalance(params.joinSeat.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
        const joinSeat = { ...params.joinSeat, stake }

        // blocks.player.current?.show(time, joinSeat, gameState.state.userNotes)
        if (
          currentUserSeatedRef.current ||
          gameState.state?.isTourney ||
          gameState.state?.isZoomGame
        ) {
          setPlayerSeatEmpty(true)
        }

        const player = blocks.player.current?.getByIndex(joinSeat.seatId)
        player.setUsername(joinSeat.username)
        player.setBalance(joinSeat.stake)
        player.setAvatar(joinSeat.avatarId)
        await player.getSeat().setVisibility(false)
        await player.setVisibility(true, true)
        statusUpdate(joinSeat.seatId, joinSeat.state, true)

        table.getPlayerStats(gameState.state?.isTourney, [params.joinSeat.userId])
      } else if (event === 'table-player-status') {
        ['fold', 'check'].includes(params.status) && play(params.status)
        statusUpdate(params.seatId, params.status, true)

      } else if (event === 'table-player-hide') {
        if (params.userWasSeated) {
          // blocks.commonValues.current?.setCurrentUserSeated(false)
          currentUserSeatedRef.current = false
        }

        // blocks.player.current?.hide(time, params.seatId)
        if (
          currentUserSeatedRef.current ||
          gameState.state?.isTourney ||
          gameState.state?.isZoomGame
        ) {
          setPlayerSeatEmpty(true)
        } else {
          setPlayerSeatEmpty(false)
        }

        const player = blocks.player.current?.getByIndex(params.seatId)
        player.getStatus().showSitout(false)
        player.getStatus().showExtraBadge(null)
        player.getStatus().showPlayerTurn(null)
        player.getStatus().showBlackout(false)
        await player.setVisibility(false)
        await player.getSeat().setVisibility(true)
      } else if (event === 'table-player-init') {
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, stake }
        })

        // blocks.player.current?.init(null, seats, gameState.state.userNotes)
        seats.forEach(user => {
          const player = blocks.player.current?.getByIndex(user.seatId)
          player.setUsername(user.username)
          player.setBalance(user.stake)
          player.setAvatar(user.avatarId)
          player.getSeat().setVisibility(false, false)
          player.setVisibility(true, false)
          statusUpdate(user.seatId, user.state, false)
        })
      } else if (event === 'table-player-init-clear') {
        const shiftSeatId = params.userSeatId !== -1 ? params.userSeatId : 0
        blocks.emoji?.current?.getAll().forEach(emoji => emoji.hide())
        blocks.chatBubble.current?.getAll().forEach(bubble => bubble.hide())
        blocks.dealCards.current.resetPercentage()
        await shiftSeats(shiftSeatId)
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, stake }
        })

        // blocks.player.current?.init(null, seats, gameState.state.userNotes, true)
        points.seats.forEach(async (_, seatId) => {
          if (!seats.find(user => user.seatId === seatId)) {
            const player = blocks.player.current?.getByIndex(seatId)
            await player.setVisibility(false)
            await player.getSeat().setVisibility(true)
          }
        })
        seats.forEach(async user => {
          const player = blocks.player.current?.getByIndex(user.seatId)
          player.setUsername(user.username)
          player.setBalance(user.stake)
          player.setAvatar(user.avatarId)
          statusUpdate(user.seatId, user.state, true)
          await player.getSeat().setVisibility(false, true)
          await player.setVisibility(true, true)
        })

      } else if (event === 'table-player-update') {
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, stake }
        })

        // blocks.player.current?.update(time, seats)
        seats.forEach(user => {
          const player = blocks.player.current?.getByIndex(user.seatId)
          player.setBalance(user.stake)
          if (user.state === 'muck') {
            statusUpdate(user.seatId, user.state, true)
          }
        })
      } else if (event === 'table-zoom-players-show') {
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, stake }
        })

        const currentUserData = seats.find(user => user.seatId === params.userSeatId)

        if (params.previousUserSeatId !== null) {
          blocks.emoji?.current?.getAll().forEach(emoji => emoji.hide())
          blocks.chatBubble.current?.getAll().forEach(bubble => bubble.hide())
          blocks.dealCards.current.resetPercentage()
          await shiftSeats(params.userSeatId)
          // blocks.player?.current?.hide(null, params.previousUserSeatId)
          // blocks.player?.current?.show(null, currentUserData, gameState.state.userNotes)

          const previousPlayer = blocks.player.current?.getByIndex(params.previousUserSeatId)
          previousPlayer.setVisibility(false, false)
          previousPlayer.getSeat().setVisibility(true, false)

          const player = blocks.player.current?.getByIndex(currentUserData.seatId)
          player.setUsername(currentUserData.username)
          player.setBalance(currentUserData.stake)
          player.setAvatar(currentUserData.avatarId)
          player.getSeat().setVisibility(true, false)
          player.setVisibility(true, false)
          statusUpdate(currentUserData.seatId, currentUserData.state, false)
        }

        const otherUserSeats = seats.filter(user => user.seatId !== params.userSeatId)
        // blocks.player.current?.showMultiple(time, otherUserSeats, gameState.state.userNotes, true)
        if (
          gameState.state?.isZoomGame
        ) {
          setPlayerSeatEmpty(true)
        }
        otherUserSeats.forEach(async user => {
          const player = blocks.player.current?.getByIndex(user.seatId)
          player.setUsername(user.username)
          player.setBalance(user.stake)
          player.setAvatar(user.avatarId)
          statusUpdate(user.seatId, user.state, true)
          await player.getSeat().setVisibility(false, true)
          await player.setVisibility(true, true)
        })

      } else if (event === 'table-zoom-players-hide') {
        if (params.userWasSeated) {
          // blocks.commonValues.current?.setCurrentUserSeated(false)
          currentUserSeatedRef.current = false
        }

        /// blocks.player.current?.hideMultiple(time, params.seatIds)
        if (
          currentUserSeatedRef.current ||
          gameState.state?.isTourney ||
          gameState.state?.isZoomGame
        ) {
          setPlayerSeatEmpty(true)
        } else {
          setPlayerSeatEmpty(false)
        }
        params.seatIds.forEach(async seatId => {
          const player = blocks.player.current?.getByIndex(seatId)
          player.getStatus().showSitout(false)
          player.getStatus().showExtraBadge(null)
          player.getStatus().showPlayerTurn(null)
          player.getStatus().showBlackout(false)
          await player.setVisibility(false)
          await player.getSeat().setVisibility(true)
        })
      } else if (event === 'table-player-balance') {

        const userChips = params.betChipsInfo.map(user => {
          const balance = store.PokerTables.getFormattedBalance(user.balance, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, balance }
        })

        // blocks.player.current?.balance(userChips)
        userChips.forEach(({ seatId, balance }) => {
          blocks.player.current?.getByIndex(seatId).setBalance(balance)
        })
      } else if (event === 'table-player-clean') {
        // blocks.player.current?.clean(true, false, false)
        statusClean(true, false, false)
      } else if (event === 'table-player-extra-timer-show') {
        // blocks.timing.current?.showExtraTimer(params.availableExtraTime)
        blocks.timeExtra.current?.show(true, params.availableExtraTime)
      } else if (event === 'table-player-extra-timer-hide') {
        // blocks.timing.current?.hideExtraTimer()
        blocks.timeExtra.current?.hide(true)
      } else if (event === 'table-player-update-balance') {
        const userChips = params.betChipsInfo.map(betChipUser => {
          const userCurrentBalance = gameState.state?.userSeats.find(user => user.seatId === betChipUser.seatId)?.stake || 0
          const balance = store.PokerTables.getFormattedBalance(betChipUser.balance + userCurrentBalance, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...betChipUser, balance }
        })

        // blocks.player.current?.balance(userChips)
        userChips.forEach(({ seatId, balance }) => {
          blocks.player.current?.getByIndex(seatId).setBalance(balance)
        })
      } else if (event === 'table-move-chips-bet-chips') {
        play('betChips', true).then(() => {})
        const currentChipsArr = chipsRef.current
        params.betChipsInfo.forEach(chips => {
          const seatId = chips.seatId
          const findSeatIndex = currentChipsArr.findIndex(user => user.seatId === seatId)
          if (findSeatIndex !== -1) {
            chipsRef.current.splice(findSeatIndex, 1, chips)
          } else {
            chipsRef.current.push(chips)
          }
        })
        const userChips = params.betChipsInfo.map(user => {
          const amount = store.PokerTables.getFormattedBalance(user.amount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
          return { ...user, amount }
        })

        blocks.userChips.current?.betChips(true, userChips)
      } else if (event === 'table-move-chips-win-chips') {
        play('chipDistribution').then(() => {})
        blocks.bankChips.current?.winChips(true, params.winnerInfo)
      } else if (event === 'table-move-chips-collect-chips') {
        play('chipCollection').then(() => {})
        blocks.userChips.current.collectChips(true)
        blocks.bankChips.current.collectChips(true, chipsRef.current)
        chipsRef.current = []
      } else if (event === 'table-move-chips-update-pot-amounts') {
        potsRef.current = params.gamePots ? [...params.gamePots] : []
        potsRitRef.current = params.gamePotsRit ? [...params.gamePotsRit] : []
        const pots = params.gamePots ? [...params.gamePots].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind, gameState.state?.isTourney)) : []
        const potsRit = params.gamePotsRit ? [...params.gamePotsRit].map(pot => store.PokerTables.getFormattedBalance(pot, gameState.state?.gameBigBlind, gameState.state?.isTourney)) : []

        blocks.bankChips.current?.updatePotsAmounts(true, { pots, potsRit })
      } else if (event === 'table-move-chips-update-total-pot-amount') {
        const totalPotAmount = store.PokerTables.getFormattedBalance(params.gameTotalPotAmount, gameState.state?.gameBigBlind, gameState.state?.isTourney)
        const hideTotalPot = params.gameTotalPotAmount === 0
        blocks.bankChips.current?.updateTotalPotAmount(totalPotAmount, hideTotalPot)
      } else if (event === 'table-chat-bubble-show' && !store.PokerTables.isChatBubbleHidden && !store.PokerTables.isChatMuteAll) {
        // For Voice
        const message = params.chatMessage.path ? `Voice Message ${params.chatMessage.voiceDuration}s` : params.chatMessage.message
        blocks.chatBubble.current?.getByIndex(params.chatMessage.seatId).show(message)
      } else if (event === 'table-emoji-show') {
        if (params.showOnAllPlayers && gameState.state?.isTourney) {
          gameState.state?.userSeats?.forEach(user => {
            blocks.emoji.current?.getByIndex(user.seatId).show(params.emojiId, params.emojiSeatId === gameState.state.userSeatId)
          })
        } else {
          blocks.emoji.current?.getByIndex(params.emojiSeatId).show(params.emojiId, params.emojiSeatId === gameState.state.userSeatId)
        }
      } else if (event === 'table-winner-show') {
        const winners = [...params.winnerInfo]
        params.winnerInfo = winners.map((winner, winnerIndex) => {
          let formattedProfit = store.PokerTables.getFormattedBalance(
            winner.winnerProfit,
            gameState.state?.gameBigBlind,
            gameState.state?.isTourney
          )
          formattedProfit = [0, '0', '0BB'].includes(formattedProfit) ? '' : `+${formattedProfit}`
          winner.winnerProfit = formattedProfit

          blocks.winner.current.getByIndex(winnerIndex).show(true, winner.seatId, winner.winnerProfit, winner.isWinTheButton)

          return winner
        })

      } else if (event === 'table-deal-cards-open-cards') {
        // blocks.player.current?.clean(false, true, false)
        statusClean(false, true, false)
        if (flipCardResp.length !== params.userCards.length) {
          flipCardResp = [...params.userCards]
          play('flipCard').then(() => {})
        }
        const userCards = params.openCards.map((info) => ({ ...info, cards: info.cards.map(normalizeCard) }))
        blocks.dealCards?.current.openCards(time, userCards, gameState.state?.userSeatId)
      } else if (event === 'table-deal-cards-deal-cards') {
        play('cardsDeal').then(() => {})
        const setTableTabCards = () => {
          sharedComponents.tabs.current?.showTabCards(currentTableIndex.current, params.userCards, 75)
        }

        const userSeats = params.userSeats
          .filter((seat: any) => seat.cards.length > 0 && (params.userSeatId === seat.seatId || seat.state !== 'fold'))
          .map((info) => ({ ...info, cards: info.cards.map(normalizeCard) }))

        await blocks.dealCards.current?.dealCards(true, userSeats, params.userSeatId)
        await blocks.dealCards.current?.openCards(true, userSeats, params.userSeatId, setTableTabCards)

      } else if (event === 'table-deal-cards-remove-cards') {
        blocks.dealCards.current?.removeCards(true, params.seatId)
      } else if (event === 'table-deal-cards-dim-cards') {
        blocks.dealCards.current?.dimCards(true, params.seatId)
      } else if (event === 'table-open-cards-open') {

        const numberOfCards = params.openCards.length

        if (numberOfCards === 5) play('river').then(() => {})
        else if (numberOfCards === 4) play('turn').then(() => {})
        else play('flop').then(() => {})

        const displayHandStrength = () => { // Passing this as a callback so that hand strength will only update after table card animation completes
          if (!table?.newGameEngine) {
            if (params.handStrength) {
              blocks.handStrength.current?.show(params.handStrength)
              modals.handStrengthMeter.current?.update(params.handStrength)
            } else {
              blocks.handStrength.current?.hide()
              modals.handStrengthMeter.current?.reset()
            }
          }
        }
        const openCards = params.openCards.map(normalizeCard)
        blocks.openCards.current?.open(true, openCards, theme.frontCardType, theme.backCardType, displayHandStrength)

      } else if (event === 'table-shift-seats') {
        blocks.emoji.current?.getAll().forEach(emoji => emoji.hide())
        blocks.chatBubble.current?.getAll().forEach(bubble => bubble.hide())
        blocks.dealCards.current.resetPercentage()
        await shiftSeats(params.userSeatId, SeatShiftAnimationType.Combined)
      } else if (event === 'table-player-hand-strength-show') {
        blocks.handStrength.current?.show(params.handStrength)
      } else if (event === 'table-player-hand-strength-hide') {
        blocks.handStrength.current?.hide()
      } else if (event === 'table-rit-show') {
        blocks.rit.current?.show()
      } else if (event === 'table-rit-hide') {
        blocks.rit.current?.hide()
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
        let largest = 0
        let maxWinPercentSeatId = ''
        const counts = {}
        Object.keys(winPercentagesInfo).forEach((seatID) => {
          if (largest < Number(winPercentagesInfo[seatID])) {
            largest = Number(winPercentagesInfo[seatID])
            maxWinPercentSeatId = seatID
          }
          counts[winPercentagesInfo[seatID]] = (counts[winPercentagesInfo[seatID]] || 0) + 1
        })
        if (maxWinPercentSeatId && counts[winPercentagesInfo[maxWinPercentSeatId]] > 1) {
          maxWinPercentSeatId = ''
        }
        points.seats.forEach((point, seatIndex) => {
          if (winPercentagesInfo[seatIndex]) {
            blocks.dealCards.current.showPercentage(seatIndex, `${winPercentagesInfo[seatIndex]}%`, Number(maxWinPercentSeatId) === seatIndex)
          }
        })
        // blocks.dealHandStrength.current?.showPercentage(true, winPercentagesInfo)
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
        // blocks.player.current?.updateBorder(currentUser?.seatId, params)
        const { userName, userNotes } = params
        const player = blocks.player.current?.getByIndex(currentUser?.seatId)
        const userNote = table?.newGameEngine ? userNotes.find(user => user.userName === userName) : userNotes.find(user => user.userId === currentUser?.seatId)
        if (gameState.state?.gameAnonymous) {
          return
        }
        if (userNote) {
          if (userNote.color) {
            player.updateBorder(userNote.color)
          } else {
            player.updateBorder()
          }
          if (userNote.message) {
            player.setNoteVisibility(true)
          } else {
            player.setNoteVisibility(false)
          }
        } else {
          player.updateBorder()
        }
      } else if (event === 'table-set-user-avatar') {
        if (table.userSeated && gameState.state?.userSeats) {
          const currentUser = gameState.state.userSeats.find(seat => seat.seatId === gameState.state.userSeatId)
          if (currentUser) currentUser.avatarId = params // Updating avatarId in game state also
          // blocks.player.current?.updateAvatar({
          //   seatId: gameState.state.userSeatId,
          //   avatarId: params,
          // })
          blocks.player.current?.getByIndex(gameState.state.userSeatId).setAvatar(params)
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
        bountyChipsArr.forEach((bounty) => {
          const bountyChip = blocks.player.current?.getByIndex(params.seatId).getBountyChip()
          if (bounty.showBounty) {
            bountyChip.show(bounty.bountyAmount)
          }
          else {
            bountyChip.hide()
          }
        })
      } else if (event === 'table-bounty-hide-chip') {
        blocks.player.current?.getByIndex(params.seatId).getBountyChip().hide()

      } else if (event === 'table-player-hand-strength-meter-show') {
        if (store.PokerTables.isShowHandStrengthSelected) {
          modals.handStrengthMeter.current?.show(params.handStrength)
        }
      } else if (event === 'table-player-hand-strength-meter-hide') {
        modals.handStrengthMeter.current?.hide()
      } else if (event === 'table-player-hand-strength-meter-update') {
        if (store.PokerTables.isShowHandStrengthSelected) {
          modals.handStrengthMeter.current?.update(params.handStrength)
        }
      }

      // -------------------------------------- Modals Events ------------------------------------- //

      else if (event === 'table-player-action-show') {
        if (params.userStatus === 'none') {
          modals.raiseAction.current?.hide()
        }
        if (modals.raiseAction.current && !modals.raiseAction.current.isRaiseActionVisible()) {
          modals.playerAction.current?.show(params)
          modals.raiseAction.current?.setData(params)
        }
      } else if (event === 'table-zoom-game-user-action') {
        if (!params.actionIdList || (params.actionIdList.length === 1 && params.actionIdList.includes(3))) {
          modals.advanceAction.current?.hideZoomAction()
        }
        const stake = gameState.state.userSeats.find(user => user.seatId === gameState.state.userSeatId)?.stake || 0
        if (!gameState.state.isSitOut && stake > 0) { // Checking if user has gone all in then do not show advance buttons, this implementation should be shifted to backend
          modals.advanceAction.current?.showZoomGameActions(params)
        }
      } else if (event === 'table-player-action-hide') {
        modals.playerAction.current?.hide()
        modals.raiseAction.current?.hide()
      } else if (event === 'table-player-advance-action-show') {
        const stake = gameState.state.userSeats.find(user => user.seatId === gameState.state.userSeatId)?.stake || 0
        if (!gameState.state.isSitOut && stake > 0) { // Checking if user has gone all in then do not show advance buttons, this implementation should be shifted to backend
          modals.advanceAction.current?.show(params)
        }
      } else if (event === 'table-player-advance-action-hide') {
        modals.advanceAction.current?.hide()
        // TODO: To check: Why was this added, below line causes raise action to disappear when user's extra time starts
        // modals.raiseAction.current?.hide()
      } else if (event === 'table-zoom-game-advance-action-hide') {
        modals.advanceAction.current?.hideAdvanceActions()
      } else if (event === 'table-player-advance-action-reset-checkbox') {
        modals.advanceAction.current?.reset()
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
        modals.tourneyMessage.current?.show(params.gameTableMessagesDetails)
      } else if (event === 'table-tourney-message-hide') {
        modals.tourneyMessage.current?.hide(params?.isFinalBubble)
      } else if (event === 'table-tourney-break-show') {
        modals.tourneyBreak.current?.show(params.gameTableMessagesDetails)
      } else if (event === 'table-tourney-break-hide') {
        modals.tourneyBreak.current?.hide()
      } else if (event === 'table-tourney-break-timer-set') {
        modals.tourneyBreak.current?.setTimer(params.tourneyBreakTimer)
      } else if (event === 'table-tourney-winner-show') {
        modals.bounty.current?.show(params.gameTourneyWinnerDetails)
      } else if (event === 'table-tourney-bounty-show') {
        modals.bounty.current?.show(params)
      } else if (event === 'table-add-on-action-show') {
        modals.addOnAction.current?.show()
      } else if (event === 'table-add-on-action-hide') {
        modals.addOnAction.current?.hide()
      } else if (event === 'table-add-on-modal-show') {
        modals.addOn.current?.show(params.gameAddOnDetails)
      } else if (event === 'table-add-on-modal-hide') {
        modals.addOn.current?.hide()
      } else if (event === 'table-rejoin-show') {
        modals.reJoin.current?.show(params.isAutoSitout)
      } else if (event === 'table-rejoin-hide') {
        modals.reJoin.current?.hide()
      } else if (event === 'table-post-blinds-show') {
        if (gameState.state?.userSeats.length > 2) {
          modals.postBlinds.current?.show(params)
        }
      } else if (event === 'table-post-blinds-hide') {
        modals.postBlinds.current?.hide()
      } else if (event === 'table-waiting-list-show') {
        // Sometime BE is not handling this case
        if (!gameState.state?.userSeated && gameState.state?.userSeatId === -1 && gameState.state?.userSeats.length === gameState.state?.gameNumberOfSeats) {
          modals.joinWaitingList.current?.show(params)
        }
      } else if (event === 'table-waiting-list-hide') {
        modals.joinWaitingList.current?.hide()
      } else if (event === 'table-rebuy-show') {
        modals.rebuy.current?.show(params.gameReBuyDetails)
      } else if (event === 'table-rebuy-hide') {
        modals.rebuy.current?.hide()
      } else if (event === 'table-common-message-show') {
        const topUpAction = () => {
          modals.commonMessage.current?.hide()
          sharedComponents.topUp.current?.show(gameState)
        }

        const zoomBuyIn = () => {
          modals.commonMessage.current?.hide()
          modals.zoomBuyIn.current?.show(params.zoomBuyIn)
        }

        const leaveSeatAction = () => {
          if (table?.newGameEngine) {
            (table as PokerTableViewNew).quitLobby()
            modals.commonMessage.current?.hide()
          } else {
            modals.commonMessage.current?.hide()
            // table.c.leaveSeat(gameState.state?.userSeatId)
            (table as PokerTableView).c.leaveSeat()
          }
        }
        params.gameTableMessagesDetails.topUpAction = params.zoomBuyIn ? zoomBuyIn : topUpAction
        params.gameTableMessagesDetails.leaveSeatAction = leaveSeatAction
        modals.commonMessage.current?.show(params.gameTableMessagesDetails)
      } else if (event === 'table-block-user') {
        modals.buyIn.current?.hide()
        modals.commonMessage.current?.show(params)
      } else if (event === 'table-details-set-data') {
        blocks.details.current?.setData(params)
      } else if (event === 'table-buy-in-open') {
        modals.buyIn.current?.show(gameState, null, true, currentTableIndex)
      } else if (event === 'table-buy-in-hide') {
        modals.buyIn.current?.hide()
      } else if (event === 'table-zoom-buy-in-open') {
        modals.zoomBuyIn.current?.show(params)
      } else if (event === 'table-zoom-buy-in-hide') {
        modals.zoomBuyIn.current?.hide(params.handleModal)
      } else if (event === 'table-deal-making-get-data') {
        const isDealMaking = gameState.state?.isDealMaking
        if (isDealMaking) {
          (table as PokerTableView).c.getDealMakingData(false)
        }
      } else if (event === 'table-deal-making-action-show') {
        modals.dealAction.current?.show()
      } else if (event === 'table-deal-making-action-hide') {
        modals.dealAction.current?.hide()
      } else if (event === 'table-deal-making-list-show') {
        modals.deal.current?.show(params)
      } else if (event === 'table-deal-making-list-update') {
        modals.deal.current?.updateData(params)
      } else if (event === 'table-deal-making-list-hide') {
        modals.deal.current?.hide()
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
        modals.dealMessage.current?.show(params)
      } else if (event === 'table-deal-making-message-hide') {
        modals.dealMessage.current?.hide()
      } else if (event === 'table-player-tab-timer-show') {
        sharedComponents.tabs.current?.toggleTabTimer(currentTableIndex.current, true)
        table.setTableTabTimer(true)
      } else if (event === 'table-player-tab-timer-hide') {
        if (!gameState.state?.isBuyInOpen) {
          sharedComponents.tabs.current?.toggleTabTimer(currentTableIndex.current, false)
        }
        table.setTableTabTimer(false)
      } else if (event === 'table-player-tab-cards-show') {
        sharedComponents.tabs.current?.showTabCards(currentTableIndex.current, params.userCards, 75)
      } else if (event === 'table-player-tab-cards-hide') {
        sharedComponents.tabs.current?.hideTabCards(currentTableIndex.current, 75)
      } else if (event === 'table-chat-message') { // Confirm this logic
        const { userId } = store.AuthStore
        if ((userId === params.chatMessage.userId) ||
          (!store.PokerTables.isChatMuteAll && !(params.chatMessage.seatId === -1 && store.PokerTables.isSpectatorChatMuted))) {
          gameState.setState(table.roomId, { chatMessages: [params.chatMessage, ...gameState.state.chatMessages].slice(0, 20) })

          sharedComponents.chat.current?.addMessage(gameState)
        }
      } else if (event === 'table-user-seated') {
        table.setUserSeated(params.userSeated)
      } else if (event === 'table-final-table') {
        const finalTableThemeId = gameState.state?.finalTableThemeId || 0
        sharedComponents.desk.current[currentTableIndex.current]?.setNativeProps({ source: tableDesks[`tourneyDesk${finalTableThemeId}`] })
        sharedComponents.background.current[currentTableIndex.current]?.setNativeProps({ source: tableBackgrounds[`tourneyBackground${finalTableThemeId}`] })
      } else if (event === 'table-update-theme') {
        const { tableThemeId } = params
        sharedComponents.desk.current[currentTableIndex.current]?.setNativeProps({ source: tableDesks[`tourneyDesk${tableThemeId}`] })
        sharedComponents.background.current[currentTableIndex.current]?.setNativeProps({ source: tableBackgrounds[`tourneyBackground${tableThemeId}`] })
      } else if (event === 'table-throw-objects-show') {
        blocks.emoji.current?.getByIndex(params.fromSeatId).throw(params.toSeatId, params.objectId)
      } else if (event === 'table-throw-objects-hide') {
        blocks.emoji.current?.getByIndex(params.seatId).hide()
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
        sharedComponents.menu.current?.exitZoomTable()
      } else if (event === 'table-show-finding-opponents') {
        modals.findingOpponents.current?.show()
      } else if (event === 'table-hide-finding-opponents') {
        modals.findingOpponents.current?.hide()
      } else if (event === 'table-zoom-update-hand-id') {
        modals.handId.current?.updateHandId(params.message)
      } else if (event === 'table-player-zoom-fold') {
        // TODO: [AVNEET] Remove when tested (moved this logic to play when showing finding opponents modal)
        // play('zoomFastFold').then(() => {})
      } else if (event === "table-common-message-modal-hide") {
        modals.commonMessage.current?.hide()
      }
    } catch (e) {
      Sentry.log(`Error in use game events roomId: ${table.roomId} - ${e} - ${JSON.stringify({ event, params })}`)
    }
  }, [table, gameState])

  return {
    handleMain: (event, params) => requestAnimationFrame(() => handleMain(event, params))
  }

}
