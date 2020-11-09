import { TableConnector } from '../../connector'

let requestedSeatId = -1

function getReservedSeatDetails(this: TableConnector, response) {
  const data: any = {
    isReserved: null,
    reserveSeatActionMessage: null,
    balance: -1,
    reserveTimer: 0,
    minBuyIn: -1,
    maxBuyIn: -1,
    reservedSeatId: -1,
    timestamp: 0
  }

  if (response && response.calledFromWaitList && this.parseInt(response.tableIndex) === requestedSeatId) {
    data.isReserved = !this.parseBool(response.message)
    data.reserveSeatActionMessage = this.parseString(response.message)
    data.balance = this.parseInt(response.balance)
    data.reserveTimer = this.parseString(response.message) ? 0 : this.parseInt(response.reservedTimer)
    data.minBuyIn = this.parseInt(response.minBuyIn)
    data.maxBuyIn = this.parseInt(response.maxBuyIn)
    data.reservedSeatId = this.parseInt(response.tableIndex)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

// function getAutoPostBBDetails(this: TableConnector, response) {
//   const data: any = {
//     autoPostBB: null,
//     showAutoPostBB: null,
//     timestamp: 0
//   }
//   if (response) {
//     data.autoPostBB = response.autoPostBB
//     data.showAutoPostBB = response.autoPostBBButtonClicked
//     data.timestamp = this.parseInt(response.timestamp)
//   }
//
//   return data
// }

function getPlayerState(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.status = 4
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function cancelReservedSeat(this: TableConnector) {
  return { isReserved: null, reserveSeatActionMessage: null }
}

function getPlayerStateOnCancellation(this: TableConnector, response) {
  return { seatId: this.parseInt(response.tableIndex), status: 0 }
}

function getPlayerStateOnReserve(this: TableConnector, response) {
  return { seatId: this.parseInt(response.tableIndex), status: 4 }
}

function processReserveSeatAction(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'
  this.fireEvent(`${eventType}-reserve-seat`, getReservedSeatDetails.call(this, response))
  this.fireEvent(`${eventType}-player-state-change`, getPlayerStateOnReserve.call(this, response))
  // this.fireEvent(`${eventType}-auto-post-big-blind`, getAutoPostBBDetails.call(this, response))
}

function processUserReservedTimerAction(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'
  this.fireEvent(`${eventType}-reserved-timer-action`, response)
}

function processUserReserveCancellation(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'
  this.fireEvent(`${eventType}-cancel-reserved-seat`, cancelReservedSeat.call(this, response))
  this.fireEvent(`${eventType}-player-state-change`, getPlayerStateOnCancellation.call(this, response))
}

async function reserveSeat(this: TableConnector, seatId, reserve) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  requestedSeatId = seatId

  const response: any = await this.emitAsync(
    'ReservedRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      tableIndex: seatId,
      reserve: reserve,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'UserSeatActionResponse:reservedaction',
      processMethod: processReserveSeatAction.bind(false)
    }, {
      triggerAction: 'UserSeatActionResponse:reservedcancelaction',
      processMethod: processUserReserveCancellation.bind(false)
    }, {
      triggerAction: 'UserSeatActionResponse:reservedtimeraction',
      processMethod: processUserReservedTimerAction.bind(false)
    }]
  )
}
export default {
  requestMethod: reserveSeat,
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedaction',
    processMethod: processReserveSeatAction.bind(true)
  }, {
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    processMethod: processUserReserveCancellation.bind(true)
  }, {
    triggerAction: 'UserSeatActionResponse:reservedtimeraction',
    processMethod: processUserReservedTimerAction.bind(true)
  }]
}
