import { TableConnector } from '@services'

function processPlayerStateChange(this: TableConnector, response) {
  let data = {}
  if (response) {
    data = {
      seatId: this.parseInt(response.tableIndex),
      status: this.parseInt(response.status),
    }
  }

  this.emit('auto-player-state-change', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    processMethod: processPlayerStateChange
  }]
}
