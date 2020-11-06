import { TableConnector } from '@services'

function processResetGameTable(this: TableConnector) {
  const data = { userCards: [], currentTurnSeatId: -1 }
  this.emit('resetGameTable', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'ResetResponse',
    processMethod: processResetGameTable,
  }]
}
