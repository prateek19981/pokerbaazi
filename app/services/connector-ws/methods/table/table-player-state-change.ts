import { TableConnector } from '@services'

function stateChangeHandler(this: TableConnector, response) {
  return {
    seatId: this.parseInt(response.tableIndex),
    status: this.parseInt(response.status)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    mobxEventName: 'playerStateChange',
    processMethod: stateChangeHandler,
  }]
}
