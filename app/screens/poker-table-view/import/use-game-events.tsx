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

  const isSelectedBB = async () => {
    // FIXME: Load table settings from async storage in PokerTableMainModel::afterAttach
    // FIXME: Make sure that all settings update in PokerTableMainModel before saving
    const data = await store.PokerTables.loadTableSettings()
    if (data) {
      return data.listSwitchItems[1].isSelected
    } else {
      return false
    }
  }

  const handleMain = useCallback((event, params) => {

    const time = Date.now() - params.timestamp

    if (event === 'table-init') {
      setTimeout(() => {
        const { openCards, gameChips, userSeatId, userCards, gameTotalPotAmount, gameSplitPots, userSeats } = params
        // 1. Update static (non-animated) table state (images, badges, D-icon, open cards, total pot, bank)
        // 2. Winner animation (if relevant)
        // 3. Spinner animation (if relevant)

        // >>>>>> User Badge, Image, Label
        isSelectedBB().then((isSelected: boolean) => {
          blocks.playerBadge.current.init(null, userSeats, isSelected, table.bigBlind)
          blocks.playerImage.current.init(null, userSeats)
        })

        // >>>>>> Open Cards Table
        if (openCards.length > 0) {
          blocks.openCards.current.open(null, openCards)
        }

        // >>>>>> Deal Cards User
        const userOpenCards = []
        if (userSeatId > 0 && userCards.length > 0) {
          userOpenCards.push({
            userCards: Array.from(userCards),
            seatId: userSeatId
          })
        }
        const seatIndices = Array.from(userSeats).filter((user: any) => user.cards.length > 0).map((user: any) => user.seatId)
        blocks.dealCards.current.dealCards(null, seatIndices, userOpenCards)

        // >>>>>> Pot
        if (gameSplitPots.length) {
          blocks.moveChips.current.updatePotsAmounts(null, gameSplitPots)
        }

        if (gameTotalPotAmount) {
          blocks.moveChips.current.updateTotalPotAmount(gameTotalPotAmount)
        }

        // >>>>>> Chips
        if (gameChips.length > 0) {
          blocks.moveChips.current.betChips(null, gameChips)
        }

      }, 3000)
    }

    if (event === 'table-spinner' && params.spinnerInfo) {

      blocks.timing.current && blocks.timing.current.show(time, params.spinnerInfo.turnSeatId, params.spinnerInfo.timerTime)

      if (params.spinnerInfo.timerName === 'ExtraTime') {
        blocks.playerBadge.current.status(time, params.spinnerInfo.seatId, 'extraTime')
      }

      if (params.spinnerInfo.timerName === 'DisconnectedTime') {
        blocks.playerBadge.current.status(time, params.spinnerInfo.seatId, 'disconnected')
      }

    }

    if (event === 'table-winner' && params.winnerInfo.length > 0) {

      blocks.winner.current && blocks.winner.current.show(time, params.winnerInfo)

    }

    if (event === 'table-user-action') {
      blocks.playerBadge.current.status(time, params.turnSeatId, params.turnAction)

      if (params.turnSeatId === 'fold') {
        blocks.playerImage.current.status(time, params.turnSeatId, 'fold')
        blocks.dealCards.current.removeCards(time, params.turnSeatId)
      }
    }

    if (event === 'table-reveal-cards') {
      blocks.openCards.current.open(time, params.openCards)
    }

    if (event === 'table-bet-chips') {
      isSelectedBB().then((isSelected: boolean) => {
        blocks.playerBadge.current.balance([{
          seatId: params.turnSeatId, balance: params.balance,
        }], isSelected, table.bigBlind)
        blocks.moveChips.current.betChips(0, [
          { seatId: params.turnSeatId, amount: params.betAmount },
        ])
      })

    }

  }, [table.isTableReady, table.pointsReady, table.spawnBlocks])

  return {
    handleMain
  }

}
