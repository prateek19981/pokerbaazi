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
  }

  if (response && response.calledFromWaitList && this.parseInt(response.tableIndex) === requestedSeatId) {
    data.isReserved = !this.parseBool(response.message)
    data.reserveSeatActionMessage = this.parseString(response.message)
    data.balance = this.parseInt(response.balance)
    data.reserveTimer = this.parseString(response.message) ? 0 : this.parseInt(response.reservedTimer)
    data.minBuyIn = this.parseInt(response.minBuyIn)
    data.maxBuyIn = this.parseInt(response.maxBuyIn)
    data.reservedSeatId = this.parseInt(response.tableIndex)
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
//   }
//
//     data.timestamp = this.parseInt(response.timestamp)
//   return data
// }

function cancelReservedSeat(this: TableConnector, response) {
  const data: any = {}

  if (response) {
    data.isReserved = null
    data.reserveSeatActionMessage = null
  }

  return data
}

function getPlayerStateOnCancellation(this: TableConnector, response) {
  const data: any = {}

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.status = 0
  }

  return data
}

function getPlayerStateOnReserve(this: TableConnector, response) {
  const data: any = {}

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.status = 4
  }

  return data
}

function processReserveSeatAction(this: TableConnector, response, isAutoResponse) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.reservedSeatDetails = getReservedSeatDetails.call(this, response)
    data.userState = getPlayerStateOnReserve.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-reserve-seat', data)

  // this.fireEvent(`${eventType}-reserve-seat`, getReservedSeatDetails.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, getPlayerStateOnReserve.call(this, response))
  // this.fireEvent(`${eventType}-auto-post-big-blind`, getAutoPostBBDetails.call(this, response))
}

function processAutoReserveSeatAction(this: TableConnector, response, isAutoResponse) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.reservedSeatDetails = getReservedSeatDetails.call(this, response)
    data.userState = getPlayerStateOnReserve.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-reserve-seat', data)

  // this.fireEvent(`${eventType}-reserve-seat`, getReservedSeatDetails.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, getPlayerStateOnReserve.call(this, response))
  // this.fireEvent(`${eventType}-auto-post-big-blind`, getAutoPostBBDetails.call(this, response))
}

function processUserReservedTimerAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent(`table-reserved-timer-action`, data)
}

function processAutoUserReservedTimerAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent(`table-reserved-timer-action`, data)
}

function processUserReserveCancellation(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.cancelReserveSeatDetails = cancelReservedSeat.call(this, response)
    data.userState = getPlayerStateOnCancellation.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-cancel-reserved-seat', data)

  // this.fireEvent(`${eventType}-cancel-reserved-seat`, cancelReservedSeat.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, getPlayerStateOnCancellation.call(this, response))
}

function processUserAutoReserveCancellation(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.cancelReserveSeatDetails = cancelReservedSeat.call(this, response)
    data.userState = getPlayerStateOnCancellation.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-cancel-reserved-seat', data)

  // this.fireEvent(`${eventType}-cancel-reserved-seat`, cancelReservedSeat.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, getPlayerStateOnCancellation.call(this, response))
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
      processMethod: processReserveSeatAction
    }, {
      triggerAction: 'UserSeatActionResponse:reservedcancelaction',
      processMethod: processUserReserveCancellation
    }, {
      triggerAction: 'UserSeatActionResponse:reservedtimeraction',
      processMethod: processUserReservedTimerAction
    }]
  )
}
export default {
  requestMethod: reserveSeat,
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedaction',
    processMethod: processAutoReserveSeatAction
  }, {
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    processMethod: processUserAutoReserveCancellation
  }, {
    triggerAction: 'UserSeatActionResponse:reservedtimeraction',
    processMethod: processAutoUserReservedTimerAction
  }]
}
