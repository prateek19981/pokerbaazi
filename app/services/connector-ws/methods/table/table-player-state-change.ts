import { TableConnector } from '@services'

function processPlayerStateChange(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.status = this.parseInt(response.status)
  }

  data.timestamp = this.parseInt(response.timestamp)

  // this.fireEvent('table-auto-player-state-change', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    processMethod: processPlayerStateChange
  }]
}
