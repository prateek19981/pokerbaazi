import { TableConnector } from '@services'

function processPlayerStateChange(this: TableConnector, response) {
  let data = {}
  if (response) {
    data = {
      seatId: this.parseInt(response.tableIndex),
      status: this.parseInt(response.status),
    }
  }
  this.emit('playerStateChange', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    processMethod: processPlayerStateChange,
  }]
}
