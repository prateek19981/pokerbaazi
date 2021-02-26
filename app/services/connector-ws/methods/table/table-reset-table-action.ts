import { TableConnector } from '@services'

function processResetGameTable(this: TableConnector, response: any) {
  const result = { turnSeatId: null, handStrength: null, timestamp: 0 }
  const hideState = { timestamp: null }
  const isTourney = this.isTourney

  result.turnSeatId = null
  result.timestamp = response.classObj.timestamp

  // Data event
  this.fireDataEvent('table-reset', result)

  // Aniamtion events
  this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
  this.fireAnimationEvent('table-player-tab-indicator-hide', hideState)

  if (isTourney) {
    this.fireAnimationEvent('table-tourney-message-hide', hideState) // Hiding all tourney messages
  }

  this.fireAnimationEvent('table-reset', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'ResetResponse',
    processMethod: processResetGameTable
  }]
}
