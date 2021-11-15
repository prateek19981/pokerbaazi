import { RoomHandler } from '../../connector'
import { GAME_READY_REQUEST } from '../sfs-connector-methods'

async function processGameReady(this:RoomHandler, params) {
  const result = { turnSeatId: null, handStrength: null, timestamp: 0 }
  const hideState = {
    // gameHandId: this.parseInt(response.classObj.playGroupId),
    timestamp: null
  }

  result.turnSeatId = null
  result.timestamp = params.timestamp

  // Data event
  this.fireDataEvent('table-reset', result)

  // Aniamtion events
  this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
  this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

  this.fireAnimationEvent('table-reset', result)
}

export default {
  responseHandlers: [{
    triggerAction: GAME_READY_REQUEST,
    processMethod: processGameReady
  }]
}
