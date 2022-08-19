import { TableConnector } from '@services'

function processResetGameTable(this: TableConnector, response: any) {
  const result = { turnSeatId: null, handStrength: null, timestamp: 0 }
  const tabCardsState = {
    gameHandId: this.parseInt(response.classObj.playGroupId),
    timestamp: null
  }

  result.turnSeatId = null
  result.timestamp = response.classObj.timestamp

  this.gameState.updateGameState('table-reset', result)

  this.fireAnimationEvent('table-player-tab-cards-hide', tabCardsState)
  this.fireAnimationEvent('table-player-tab-timer-hide', tabCardsState)
  this.fireAnimationEvent('table-reset', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundStopResponse',
    processMethod: processResetGameTable
  }]
}
