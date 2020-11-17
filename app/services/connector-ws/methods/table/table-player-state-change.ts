import { TableConnector } from '@services'

function processPlayerStateChange(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { seatId: null, state: null, timestamp: 0 }

  result.seatId = this.parseInt(source.tableIndex)
  result.state = this.parseInt(source.status) ? 'none' : 'SittingOut'
  result.timestamp = source.timestamp

  this.fireEvent('table-user-sit-out', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    processMethod: processPlayerStateChange
  }]
}
