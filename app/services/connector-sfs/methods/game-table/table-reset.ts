import { RoomHandler } from '../../connector'
import { TABLE_RESET } from '../sfs-connector-methods'

async function processResetData(this:RoomHandler, params) {
  const result = { turnSeatId: null, handStrength: null, timestamp: 0 }
  const hideState = {
    gameHandId: this.parseInt(this.gameHandId),
    timestamp: null
  }

  result.turnSeatId = null
  result.timestamp = params.timestamp

  const handId = { timestamp: null, message: '' }
  this.fireAnimationEvent('table-zoom-update-hand-id', handId)

  // Data event
  this.fireDataEvent('table-reset', result)

  this.setSeatEventReceived(false)
  this.setPlayersChanged(false)
  // Animation events
  this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
  this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

  this.fireAnimationEvent('table-reset', result)
}

export default {
  responseHandlers: [{
    triggerAction: TABLE_RESET,
    processMethod: processResetData
  }]
}
