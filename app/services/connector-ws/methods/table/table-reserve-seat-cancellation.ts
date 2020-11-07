import { TableConnector } from '@services'

function cancelReservedSeat(this: TableConnector, response) {
  const data: any = { timestamp: 0 }
  if (response) {
    data.isReserved = null
    data.reserveSeatActionMessage = null
    data.timestamp = this.parseInt(response.timestamp)
  }
  return data
}

function getPlayerState(this: TableConnector, response) {
  const data: any = { timestamp: 0 }
  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.status = 0
    data.timestamp = this.parseInt(response.timestamp)
  }
  return data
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
