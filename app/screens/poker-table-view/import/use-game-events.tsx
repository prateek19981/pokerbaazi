import { useCallback, useEffect, useRef } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { animationEvents } from '@services'
import { useStores } from '@models'

// Animation binding map:
//
// animation-deal-cards:dealCards(time, seatIndices, cards, user: {seatId, cards: []}) - dealCards
// animation-deal-cards:openCards(time, userPositionId, cards) - autoMuckCards + winnerInfo
// animation-deal-cards:removeCards(userPositionId) - leaveSeat
// animation-deal-cards:resetCards() - resetGameTable
// animation-dealer:show(time, seatId) - gameInitData
// animation-dealer:hide(time, callback) - always visible
// animation-move-chips:betChips(time, seats) - betChips
// animation-move-chips:collectChips(time) - collectTableChips
// animation-move-chips:winChips(time, seats, stackIndex) - winnerBalance or winnerInfo (seatId)
// animation-open-cards:openCards(time, cards) - revealCards
// animation-open-cards:highlightCards(time, cards) - winnerInfo:bestHandCards
// animation-open-cards:reset(time) - resetGameTable
// animation-player-badge:setUser(time, seatId, userInfo: { avatarId: number, avatarImage: string }) - userJoinGame
// animation-player-badge:setStatus(time, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') - playerStateChange
// animation-player-badge:setTurn(time, turn: 'call' | 'fold' | 'raise' | 'allin') - lastUserTurnDetails
// animation-player-image:setUser(time, userInfo: { avatarId: number, avatarImage: string }) - userJoinGame
// animation-player-image:setStatus(time, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') - playerStateChange
// animation-timing:showTiming(time, userPositionId, seconds) - showSpinner
// animation-timing:abort() - stopSpinner
// animation-winner:start(time, winners) - winnerInfo
// animation-winner:reset() - non-stop

export const useGameEvents = (ready, index) => {
  const store = useStores()
  const table = store.PokerTableMain.getOpenTable(index)

  const eventsAttached = useRef(false)
  const onTableReadyCallback = useRef([])
  const onTableEventCallback = useRef([])

  useFocusEffect(
    useCallback(() => {
      store.PokerTableMain.setActiveGameTableIndex(index)
      table && table.setShouldQueueEvents(false)
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  )

  useEffect(() => {
    table && table.setDomReady(true)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (table.isTableReady) {
      const tableEvents = table && table.tableEventEmitter

      if (tableEvents && !eventsAttached.current) {
        // console.log('[DEBUG] Attaching events: ', JSON.stringify(table.roomSpecs))
        eventsAttached.current = true
        onTableReadyCallback.current.forEach(callback => callback(table))
        animationEvents.forEach(event => {
          tableEvents.on(event, params => {
            onTableEventCallback.current.forEach(callback => {
              callback(table, event, params)
            })
          })
        })
      }
    }

    // console.log('table.isTableReady: ', table.isTableReady)

    //
    // if (eventsAttached.current) {
    //   console.log('[DEBUG] Attaching events (REPEATED)')
    // }
    //
    // return () => {
    //   console.log('[DEBUG] Should detach events here...')
    // }
  }, [table.isTableReady]) // eslint-disable-line react-hooks/exhaustive-deps

  return {
    onTableReady: callback => {
      if (eventsAttached.current) {
        callback(table)
      } else {
        onTableReadyCallback.current.push(callback)
      }
    },
    onTableEvent: callback => {
      onTableEventCallback.current.push(callback)
    },
  }
}
