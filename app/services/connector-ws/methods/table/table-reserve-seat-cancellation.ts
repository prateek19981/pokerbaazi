import { TableConnector } from '@services'

function cancelReservedSeat(this: TableConnector) {
  return { isReserved: null, reserveSeatActionMessage: null }
}

function getPlayerState(this: TableConnector, data) {
  return { userSeatId: this.parseInt(data.tableIndex), status: 0 }
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    mobxEventName: 'cancelReservedSeat',
    processMethod: cancelReservedSeat,
  }, {
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    mobxEventName: 'playerStateChange',
    processMethod: getPlayerState,
  }]
}
