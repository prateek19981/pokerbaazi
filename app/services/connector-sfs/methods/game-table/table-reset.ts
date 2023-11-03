import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'

async function processResetData(this:RoomHandler, params) {
  const gameHandId = this.parseInt(params.gameHandId)
  const result = { turnSeatId: null, handStrength: null, timestamp: 0, gameHandId, lastGameResetHandId: gameHandId }
  const hideState = {
    gameHandId,
    timestamp: null
  }

  result.turnSeatId = null
  result.timestamp = params.timestamp

  const handId = { timestamp: null, message: '' }

  // Data event
  this.gameState.updateGameState('table-reset', result)

  this.setSeatAnimShown(false)
  // Animation events
  this.fireAnimationEvent('table-zoom-update-hand-id', handId)
  this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
  this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

  this.fireAnimationEvent('table-reset', result)
}

export default {
  responseHandlers: [{
    triggerAction: TABLE_EVENT.RESET_TABLE,
    processMethod: processResetData
  }]
}
