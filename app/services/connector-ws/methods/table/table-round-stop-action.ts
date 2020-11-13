import { TableConnector } from '@services'

function processResetGameTable(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.userCards = []
    data.currentTurnSeatId = -1
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-reset-game-table', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundStopResponse',
    processMethod: processResetGameTable
  }]
}
