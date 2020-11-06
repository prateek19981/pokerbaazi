import { TableConnector } from '@services'

function cancelReservedSeat(this: TableConnector) {
  return { isReserved: null, reserveSeatActionMessage: null }
}

function getPlayerState(this: TableConnector, data) {
  return { seatId: this.parseInt(data.tableIndex), status: 0 }
}

function processUserReserveCancellation(this: TableConnector, response) {
  this.emit('cancelReservedSeat', cancelReservedSeat.call(this, response))
  this.emit('playerStateChange', getPlayerState.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    processMethod: processUserReserveCancellation,
  }]
}
