import { TableConnector } from '@services'

function processResetGameTable(this: TableConnector, response) {
  const data = { userCards: [], currentTurnSeatId: -1 }
  this.emit('auto-reset-game-table', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundStopResponse',
    processMethod: processResetGameTable
  }]
}
