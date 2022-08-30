import { TableConnector } from '@services'

function processResetGameTable(this: TableConnector, response: any) {
  const result = { turnSeatId: null, handStrength: null, timestamp: 0 }
  const hideState = {
    gameHandId: this.parseInt(response.classObj.playGroupId),
    timestamp: null
  }
  const handId = { timestamp: null, message: '' }

  result.turnSeatId = null
  result.timestamp = response.classObj.timestamp

  // Data event
  this.gameState.updateGameState('table-reset', result)

  // Aniamtion events
  this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
  this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

  this.fireAnimationEvent('table-zoom-update-hand-id', handId)

  this.fireAnimationEvent('table-reset', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'ResetResponse',
    processMethod: processResetGameTable
  }]
}
