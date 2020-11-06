import { TableConnector } from '@services'

function stateChangeHandler(this: TableConnector, data) {
  return {
    userSeatId: this.parseInt(data.tableIndex),
    status: this.parseInt(data.status),
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    mobxEventName: 'playerStateChange',
    processMethod: stateChangeHandler,
  }]
}
