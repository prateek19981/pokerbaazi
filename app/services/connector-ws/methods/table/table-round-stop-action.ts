import { TableConnector } from '@services'

function processResetGameTable(this: TableConnector, response: any) {
  const result = { turnSeatId: null, timestamp: 0 }

  result.turnSeatId = null
  result.timestamp = response.classObj.timestamp

  this.fireEvent('table-reset', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundStopResponse',
    processMethod: processResetGameTable
  }]
}
