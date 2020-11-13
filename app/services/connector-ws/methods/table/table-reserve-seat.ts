import { TableConnector } from '../../connector'

let requestedSeatId = -1

function getReservedSeatDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = {
    isReserved: null,
    reserveSeatActionMessage: null,
    balance: -1,
    reserveTimer: 0,
    minBuyIn: -1,
    maxBuyIn: -1,
    reservedSeatId: -1,
  }

  if (source.calledFromWaitList && this.parseInt(source.tableIndex) === requestedSeatId) {
    result.isReserved = !this.parseBool(source.message)
    result.reserveSeatActionMessage = this.parseString(source.message)
    result.balance = this.parseInt(source.balance)
    result.reserveTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reservedTimer)
    result.minBuyIn = this.parseInt(source.minBuyIn)
    result.maxBuyIn = this.parseInt(source.maxBuyIn)
    result.reservedSeatId = this.parseInt(source.tableIndex)
  }

  return result
}

function cancelReservedSeat(this: TableConnector, response: any) {
  const result: any = { }

  result.isReserved = null
  result.reserveSeatActionMessage = null

  return result
}

function getPlayerStateOnCancellation(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = 0

  return result
}

function getPlayerStateOnReserve(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = 4

  return result
}

function processReserveSeatAction(this: TableConnector, response: any) {
  const result: any = { }

  result.reservedSeatDetails = getReservedSeatDetails.call(this, response)
  result.userState = getPlayerStateOnReserve.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-reserve-seat', result)

  // this.fireEvent(`${eventType}-reserve-seat`, getReservedSeatDetails.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, getPlayerStateOnReserve.call(this, response))
  // this.fireEvent(`${eventType}-auto-post-big-blind`, getAutoPostBBDetails.call(this, response))
}

function processAutoReserveSeatAction(this: TableConnector, response: any) {
  const result: any = { }

  result.reservedSeatDetails = getReservedSeatDetails.call(this, response)
  result.userState = getPlayerStateOnReserve.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-auto-reserve-seat', result)

  // this.fireEvent(`${eventType}-reserve-seat`, getReservedSeatDetails.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, getPlayerStateOnReserve.call(this, response))
  // this.fireEvent(`${eventType}-auto-post-big-blind`, getAutoPostBBDetails.call(this, response))
}

function processUserReservedTimerAction(this: TableConnector, response: any) {
  const result: any = { }

  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent(`table-reserved-timer-action`, result)
}

function processAutoUserReservedTimerAction(this: TableConnector, response: any) {
  const result: any = { }

  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent(`table-reserved-timer-action`, result)
}

function processUserReserveCancellation(this: TableConnector, response: any) {
  const result: any = { }

  result.cancelReserveSeatDetails = cancelReservedSeat.call(this, response)
  result.userState = getPlayerStateOnCancellation.call(this, response)
  result.timestamp = this.parseInt(response.timestamp)

  // this.fireEvent('table-cancel-reserved-seat', result)

  // this.fireEvent(`${eventType}-cancel-reserved-seat`, cancelReservedSeat.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, getPlayerStateOnCancellation.call(this, response))
}

function processUserAutoReserveCancellation(this: TableConnector, response: any) {
  const result: any = { }

  result.cancelReserveSeatDetails = cancelReservedSeat.call(this, response)
  result.userState = getPlayerStateOnCancellation.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-auto-cancel-reserved-seat', result)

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
