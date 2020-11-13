import { TableConnector } from '@services'

function processResetGameTable(this: TableConnector, response: any) {
  const result: any = { }

  result.userCards = []
  result.currentTurnSeatId = -1
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-auto-reset-game-table', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundStopResponse',
    processMethod: processResetGameTable
  }]
}
