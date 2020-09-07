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

export const useGameEvents = (index) => {

  const store = useStores()
  const table = store.PokerTableMain.OpenTables[index]
  const eventsAttached = useRef(false)

  // Make sure to set game table visibility
  //
  useFocusEffect(useCallback(() => {
    table && table.setVisibility(true)
  }, [table]))

  // Get table events
  //
  useEffect(() => {
    const tableEvents = table && table.tableEventEmitter

    if (eventsAttached.current) {
      console.log('Repeated useEffect for attaching events')
    }

    if (tableEvents && !eventsAttached.current) {
      animationEvents.forEach((eventName) => {
        const logMessage = `Event [${table.roomId}] [${eventName}]: `
        const logEvents = (params) => console.log(logMessage, JSON.stringify(params))
        tableEvents.on(eventName, logEvents)
      })
      eventsAttached.current = true
    }

    return () => {
      console.log('Should detach events here...')
    }
  }, [table])
}
