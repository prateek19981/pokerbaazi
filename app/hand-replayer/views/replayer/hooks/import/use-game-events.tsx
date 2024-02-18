import { useRef } from 'react'
import { Controller } from '../../../../services'
import { getFormattedBalance, Logger } from '../../../../utils'
import { PlayerPoints } from './use-game-points'

const normalizeCard = (card = '') => (card && card.includes('10') ? card.replace('10', 'T') : card)
const theme = {
  backgroundType: 'classic',
  backCardType: 'classic',
  frontCardType: 'classic',
}

export const useGameEvents = (points: PlayerPoints, blocks: any, controller: Controller) => {
  const chipsRef = useRef<any[]>([])

  const shiftSeats = async (seatId: number) => {
    if (seatId === null || seatId === undefined || seatId < 0) {
      return
    }

    try {
      await points.shiftSeats(seatId)
    } catch (err) {
      console.log(`Shift Seats: ${err}`)
    }
  }

  const statusUpdate = async (animate = true, seatId, status = '') => {
    try {
      const player = blocks.player?.current?.getByIndex(seatId)
      const indicatorStatus = blocks.status?.current?.getByIndex(seatId)

      if (!player) return

      const playerStatus = player.getStatus()
      const { playerTurnValue } = playerStatus.getVariables()

      if (['fold', 'waitingForBlinds', 'sitOut'].includes(status)) {
        player.getVisibility() && (await playerStatus.showBlackout(animate, true))
      } else {
        await playerStatus.showBlackout(animate, false)
      }

      if (playerTurnValue.current === status && status !== 'none') return

      if (indicatorStatus) {
        if (status === 'allin') {
          indicatorStatus.show(animate)
        } else if (indicatorStatus.visible) {
          // hide AllIn indicator in case of previous user action Only for Hand Player
          indicatorStatus.hide(false)
        }
      }

      if (
        [
          'call',
          'fold',
          'raise',
          'allin',
          'check',
          'straddle',
          'sb',
          'bb',
          'muck',
          'reset',
          'postbb'
        ].includes(status)
      ) {
        playerStatus.showPlayerTurn(status)
        player.hidePlayerTurn()
      }
    } catch (error) {
      Logger.error('Handplayer Error Status Update', error)
    }
  }

  const statusClean = async () => {
    const player = blocks.player?.current?.getAll()
    if (!player || !player.length) return Promise.resolve()
    const promises = player?.map(async (player) => {
      const playerStatus = player.getStatus()
      const { playerTurnValue } = playerStatus.getVariables()

      if (['fold', 'muck', 'allin'].includes(playerTurnValue.current)) {
        return null
      }

      if (playerTurnValue.current !== 'waitingForBlinds') {
        await playerStatus.showPlayerTurn(null)
      }
    })

    return Promise.all(promises)
  }

  const tableInit = async (params, onCatch) => {
    await Promise.all(blocks.player?.current?.getAll()?.map((player) => player?.setVisibility(true, false)) || [])

    params.userSeats.forEach((user: any) => {
      const index = user.seatId
      const player = blocks.player?.current?.getByIndex(index)

      if (!player) {
        return
      }
      player.setUsername(user.username)
      player.setBalance(getFormattedBalance(user.stake))
      player.setAvatar(user.avatarId, user.activeAvatar, user.avatarExternalImage)
      player.setVisibility(true, true)
    })
    if (params.userSeated) {
      shiftSeats(params.userSeatId)
    }
    blocks.details?.current?.setData(params)?.catch(onCatch)
  }

  const handleMain = async (event: string, params: any, animate: boolean) => {
    const onCatch = (err) => Logger.log(`Handplayer Error in use game events Event -${event} Params - ${params}  Error - ${JSON.stringify(err)}`)
    const gameState = controller.gameState

    // todo get it from event
    const shouldAnimate = animate

    try {
      Logger.log(`Handplayer Frontend - Event - ${event} shouldAnimate - ${shouldAnimate} params - ${JSON.stringify(params)} `)
      if (event === 'table-init') {
        tableInit(params, onCatch)
      } else if (event === 'table-reset') {

        chipsRef.current = []
        blocks.bankChips?.current?.resetSplashPotAmount()
        blocks.splashThePot?.current?.hide()

        Promise.all([
          blocks.dealer?.current?.getByIndex()?.hide(shouldAnimate),
          blocks.openCards?.current?.reset(shouldAnimate),
          blocks.dealCards?.current?.reset(shouldAnimate),
          blocks.userChips?.current?.reset(shouldAnimate),
          blocks.bankChips?.current?.reset(shouldAnimate),
          blocks.rit?.current?.reset(shouldAnimate),
          Promise.all(
            blocks.winner?.current?.getAll()?.map(async (winner) => {
              await winner.reset(shouldAnimate)
            }) || [],
          ),
          Promise.all(
            blocks.player?.current?.getAll()?.map(async (player) => {
              player.hidePlayerTurn()
              const playerStatus = player.getStatus()
              Promise.all([
                player.handStrength(shouldAnimate, []),
                playerStatus.resetPlayerTurn(shouldAnimate),
                playerStatus.resetBlackout(shouldAnimate),
              ])
            }) || [],
          ),
          Promise.all(
            blocks.status?.current?.getAll()?.map(async (status) => {
              await status.reset(shouldAnimate)
            }) || [],
          ),
        ])?.catch(onCatch)
      } else if (event === 'table-reset-open-card') {
        blocks.openCards?.current?.hideCards(params)
      } else if (event === 'table-reset-status') {
        Promise.all(
          blocks.status?.current?.getAll()?.map(async (status) => {
            await status.reset(shouldAnimate)
          }) || [],
        )
      } else if (event === 'table-reset-deal-cards') {
        blocks.dealCards?.current?.reset(shouldAnimate)
      } else if (event === 'table-reset-bank-chips') {
        blocks.bankChips?.current?.reset(shouldAnimate)
      } else if (event === 'table-reset-user-chips') {
        blocks.userChips?.current?.reset(shouldAnimate)
      } else if (event === 'table-reset-rit') {
        blocks.rit?.current?.reset(shouldAnimate)
      } else if (event === 'table-reset-winner') {
        Promise.all(
          blocks.winner?.current?.getAll()?.map(async (winner) => {
            await winner.reset(shouldAnimate)
          }) || [],
        )
      } else if (event === 'table-reset-player') {
        Promise.all(
          blocks.player?.current?.getAll()?.map(async (player) => {
            player.hidePlayerTurn()
            const playerStatus = player.getStatus()
            await Promise.all([
              player.handStrength(shouldAnimate, []),
              playerStatus.resetPlayerTurn(shouldAnimate),
              // status.resetBlackout(shouldAnimate),
            ])
          }) || [],
        )
      } else if (event === 'table-dealer-show') {
        blocks.dealer?.current?.getByIndex()?.show(shouldAnimate, params.dealSeatId)?.catch(onCatch)
      } else if (event === 'table-dealer-hide') {
        blocks.dealer?.current?.getByIndex()?.hide(shouldAnimate)?.catch(onCatch)
      } else if (event === 'table-player-status') {
        statusUpdate(shouldAnimate, params.seatId, params.status)
      } else if (event === 'table-player-update') {
        const seats = params.seats.map((user) => {
          const stake = getFormattedBalance(user.stake)
          return { ...user, stake }
        })

        Promise.all(
          seats.map(async (user) => {
            const player = blocks.player?.current?.getByIndex(user.seatId)
            if (!player) return
            player?.setBalance(user.stake)

            if (['fold'].includes(user.state)) {
              blocks.dealCards?.current?.removeCards(false, user.seatId)?.catch(onCatch)
            }

            if (['muck', 'sitOut', 'fold', 'allin', 'none'].includes(user.state)) {
              await statusUpdate(shouldAnimate, user.seatId, user.state)
            }
          }),
        )?.catch(onCatch)
      } else if (event === 'table-player-balance') {
        const userChips = params.betChipsInfo.map((user) => {
          const balance = getFormattedBalance(user.balance)
          return { ...user, balance }
        })

        userChips.forEach(({ seatId, balance }) => {
          blocks.player?.current?.getByIndex(seatId)?.setBalance(balance)
        })
      } else if (event === 'table-player-clean') {
        statusClean()
      } else if (event === 'table-player-show-turn') {
        blocks.player.current.getAll().forEach((player: any, seatId: number) => {
          if (seatId === params.seatId) {
            player.showPlayerTurn()
          } else {
            player.hidePlayerTurn()
          }
        })
      } else if (event === 'table-player-hide-turn') {
        blocks.player.current.getAll().forEach((player: any) => {
          player.hidePlayerTurn()
        })
      } else if (event === 'table-move-chips-bet-chips') {
        const currentChipsArr = chipsRef.current
        params.betChipsInfo.forEach((chips: any) => {
          const seatId = chips.seatId
          const findSeatIndex = currentChipsArr.findIndex((user: any) => user.seatId === seatId)
          if (findSeatIndex !== -1) {
            chipsRef?.current?.splice(findSeatIndex, 1, chips)
          } else {
            chipsRef?.current?.push(chips)
          }
        })
        const userChips = params.betChipsInfo.map((user) => {
          const amount = getFormattedBalance(user.amount)
          return { ...user, amount }
        })

        blocks.userChips?.current?.betChips(shouldAnimate, userChips)?.catch(onCatch)
      } else if (event === 'table-move-chips-win-chips') {
        try {
          await blocks.bankChips?.current?.winChips(shouldAnimate, params.winnerInfo)
        } catch (err) {
          onCatch(err)
        }
      } else if (event === 'table-move-chips-collect-chips') {
        Promise.all([
          blocks.userChips?.current?.collectChips(shouldAnimate),
          blocks.bankChips?.current?.collectChips(shouldAnimate, chipsRef.current),
        ])?.catch(onCatch)
        chipsRef.current = []
      } else if (event === 'table-move-chips-update-pot-amounts') {
        const pots = params.gamePots ? [...params.gamePots] : []
        const potsRit = params.gamePotsRit ? [...params.gamePotsRit] : []

        blocks.bankChips?.current
          ?.updatePotsAmounts(shouldAnimate, { pots, potsRit }, (value) => getFormattedBalance(value))
          ?.catch(onCatch)
      } else if (event === 'table-move-chips-update-total-pot-amount') {
        const totalPotAmount = getFormattedBalance(params.gameTotalPotAmount)
        const hideTotalPot = params.gameTotalPotAmount === 0
        blocks.bankChips?.current?.updateTotalPotAmount(shouldAnimate, totalPotAmount, hideTotalPot)?.catch(onCatch)
      } else if (event === 'table-winner-show') {
        Promise.all(
          params.winnerInfo.map(async (winner, winnerIndex) => {
            let formattedProfit = getFormattedBalance(winner.winnerProfit)

            formattedProfit = [0, '0', '0BB'].includes(formattedProfit) ? '' : `+${formattedProfit}`

            const visibility = blocks.player?.current?.getByIndex(winner.seatId)?.getVisibility()

            if (!visibility) {
              return null
            }

            await blocks.winner?.current
              ?.getByIndex(winnerIndex)
              ?.show(shouldAnimate, winner.seatId, formattedProfit, winner.isWinTheButton)
          }),
        )?.catch(onCatch)
      } else if (event === 'table-splash-the-pot-show') {
          if(params.splashDropAmount) {
            const splashPotAmount = getFormattedBalance(params.splashDropAmount)
            blocks.bankChips?.current?.updateSplashPotAmount(splashPotAmount)
          }
        blocks.splashThePot.current?.show(params)
      } else if (event === 'table-win-type-show') {
        Promise.all(
          params.winTypeInfo.map(async (user) => {
            const player = blocks.player?.current?.getByIndex(user.seatId)
            if (!player) return null
            if (!player?.getVisibility()) {
              return null
            }
            player?.handStrength(shouldAnimate, [user.winType, user.winTypeRIT])?.catch(onCatch)
          }),
        )?.catch(onCatch)
      } else if (event === 'table-deal-cards-open-cards') {
        const userCards = []

        params.userCards.forEach(({ seatId, cards }) => {
          const player = blocks.player?.current?.getByIndex(seatId)
          const { playerTurnValue } = player.getStatus().getVariables()

          if (['fold', 'muck'].includes(playerTurnValue.current)) {
            return
          }
          userCards.push({
            seatId,
            cards: cards.map(normalizeCard),
            animate: shouldAnimate
          })
        })

        Promise.all([
          blocks.dealCards?.current?.openCards(userCards, gameState?.userSeatId, theme.frontCardType),
          statusClean(),
        ])?.catch(onCatch)
      } else if (event === 'table-deal-cards-deal-cards') {
        const userSeats = params.userSeats
          .filter((seat: any) => seat.cards.length > 0 && (params.userSeatId === seat.seatId || seat.state !== 'fold'))
          .map((seat) => ({ seatId: seat.seatId, cards: seat.cards.map(normalizeCard), animate: shouldAnimate }))
        blocks.dealCards?.current?.dealCards(shouldAnimate, userSeats, params.userSeatId, theme.backCardType)
        blocks.dealCards?.current?.openCards(userSeats, params.userSeatId, theme.frontCardType)
      } else if (event === 'table-deal-cards-remove-cards') {
        blocks.dealCards?.current?.removeCards(false, params.seatId)?.catch(onCatch)
      } else if (event === 'table-deal-cards-dim-cards') {
        blocks.dealCards?.current?.dimCards(shouldAnimate, params.seatId)?.catch(onCatch)
      } else if (event === 'table-open-cards-open') {
        const openCards = params.openCards.map(normalizeCard)
        blocks.openCards?.current?.open(shouldAnimate, openCards, theme.frontCardType, theme.backCardType).catch(onCatch)
      } else if (event === 'table-rit-show') {
        blocks.rit?.current?.show()?.catch(onCatch)
      } else if (event === 'table-rit-hide') {
        blocks.rit?.current?.hide(shouldAnimate)?.catch(onCatch)
      }
    } catch (e) {
      Logger.log('Handplayer Error in use game events', event, params, e)
    }
  }

  return {
    handleMain,
  }
}
