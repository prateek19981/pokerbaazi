import { TableConnector } from '@services'

function resetGameTable(this: TableConnector) {
  return { userCards: [], currentTurnSeatId: -1 }
}

export default {
  responseHandlers: [{
    triggerAction: 'ResetResponse',
    mobxEventName: 'resetGameTable',
    processMethod: resetGameTable,
  }]
}
