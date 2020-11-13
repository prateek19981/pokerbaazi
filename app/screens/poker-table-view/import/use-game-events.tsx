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
    const data = await store.PokerModals.getPokerTableSettings.loadTableSettings()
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
        const { openCards, gameChips, userSeatId, userCards, gamePots, userSeats } = params.gameState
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
        const seatIndices = Array.from(userSeats).filter(user => user.cards.length > 0).map(user => user.seatId)
        blocks.dealCards.current.dealCards(null, seatIndices, userOpenCards)

        // >>>>>> Pot
        if (gamePots.splitPotAmountList.length) {
          blocks.moveChips.current.updatePotsAmounts(null, gamePots.splitPotAmountList)
        }

        if (gamePots.totalPotAmount) {
          blocks.moveChips.current.updateTotalPotAmount(gamePots.totalPotAmount)
        }

        // >>>>>> Chips
        if (gameChips.length > 0) {
          blocks.moveChips.current.betChips(null, gameChips)
        }

        // >>>>>> emoji
        // blocks.emoji.current.show(params.smileySeatId, params.smileyId)

        // const { gameWinner, gameSpinner } = params.animationState
        // // >>>>>> Timing
        // if (gameSpinner) {
        //   blocks.timing.current.show(time, Number(gameSpinner.turnSeatId), Number(gameSpinner.timerTime))
        // }
        // // >>>>>> Winner
        // if (gameWinner.length > 0) {
        //   console.log(gameWinner)
        //   blocks.winner.current.show(time, gameWinner)
        // }

      }, 2000)
    }

  }, [table.isTableReady, table.pointsReady, table.spawnBlocks])

  return {
    handleMain
  }

}
