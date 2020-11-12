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

    // const time = params && params.timestamp ? Date.now() - params.timestamp : null

    if (event === 'table-init') {
      // 1. Update static (non-animated) table state (images, badges, D-icon, open cards, total pot, bank)
      // 2. Winner animation (if relevant)
      // 3. Spinner animation (if relevant)

      // >>>>>> User Badge, Image, Label
      isSelectedBB().then((isSelected: boolean) => {
        blocks.playerBadge.current && blocks.playerBadge.current.init(null, params.userSeats, isSelected, table.bigBlind)
        blocks.playerImage.current && blocks.playerImage.current.init(null, params.userSeats)
      })

      // >>>>>> Open Cards Table
      // params.openCards[0] - Wrong
      blocks.openCards.current && blocks.openCards.current.open(null, params.openCards[0])
  
 
      // >>>>>> Deal Cards User
      const userCards = []
      if (params.userSeatId > 0 && params.userCards.length > 0) {
        userCards.push({
          userCards: Array.from(params.userCards),
          seatId: params.userSeatId
        })
      }
      const seatIndices = params.userSeats.filter(user => user.cards.length > 0).map(user => user.seatId)
      blocks.dealCards.current && blocks.dealCards.current.dealCards(null,  seatIndices, params.gameNumberOfCards, userCards)
 

      // >>>>>> Pot
      if (params.potInfo.potAmountList.length) {
        blocks.moveChips.current && blocks.moveChips.current.updatePotsAmounts(null, params.potInfo.potAmountList)
      }

      if (params.potInfo.totalPotAmount) {
        blocks.moveChips.current && blocks.moveChips.current.updateTotalPotAmount(params.totalPotAmount)
      }
      // console.log(blocks.openCards.current)
      console.log('>>>>>>>>>>>>>',
        table.connected, table.initialized, table.pointsReady, table.spawnBlocks)
    }


  }, [table.isTableReady, table.pointsReady, table.spawnBlocks])

  return {
    handleMain
  }

}
