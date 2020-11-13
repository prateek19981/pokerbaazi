import { TableConnector } from '@services'

function processPlayerStateChange(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(response.tableIndex)
  result.status = this.parseInt(response.status)

  result.timestamp = source.timestamp

  // this.fireEvent('table-auto-player-state-change', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    processMethod: processPlayerStateChange
  }]
}
