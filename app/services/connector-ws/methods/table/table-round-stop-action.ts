import { TableConnector } from '@services'

function processResetGameTable(this: TableConnector, response: any) {
  const result = { turnSeatId: null, handStrength: null, timestamp: 0 }

  result.turnSeatId = null
  result.handStrength = null
  result.timestamp = response.classObj.timestamp

  this.fireDataEvent('table-reset', result)
  this.fireAnimationEvent('table-reset', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundStopResponse',
    processMethod: processResetGameTable
  }]
}
