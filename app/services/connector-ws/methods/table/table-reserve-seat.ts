import { TableConnector } from '../../connector'

let requestedSeatId = -1

function getReservedSeatDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = {}

  if (this.parseInt(source.tableIndex) === requestedSeatId) {
    result.reserveSeatMessage = this.parseString(source.message)
    result.userStake = this.parseInt(source.balance)
    result.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reservedTimer)
    result.gameMinBuyIn = this.parseInt(source.minBuyIn)
    result.gameMaxBuyIn = this.parseInt(source.maxBuyIn)
    result.reservedSeatId = this.parseInt(source.tableIndex)
    result.timestamp = this.parseInt(source.timestamp)
  }
  return result
}

function cancelReservedSeat(this: TableConnector, response: any) {
  const result: any = { }

  result.reserveSeatTimer = 0
  result.reserveSeatMessage = ''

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

  this.fireEvent('table-reserve-seat', getReservedSeatDetails.call(this, response))

  // this.fireEvent(`table-reserve-seat`, getReservedSeatDetails.call(this, response))
  // this.fireEvent(`table-player-state-change`, getPlayerStateOnReserve.call(this, response))
  // this.fireEvent(`table-auto-post-big-blind`, getAutoPostBBDetails.call(this, response))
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
    }
  )

  return processReserveSeatAction.call(this, response)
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
