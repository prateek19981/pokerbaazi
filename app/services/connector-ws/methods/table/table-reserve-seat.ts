import { TableConnector } from '../../connector'

let requestedSeatId = -1

function getReservedSeatDetails(this: TableConnector, response) {
  if (response && response.tableIndex === requestedSeatId && response.calledFromWaitList) {
    return {
      isReserved: !this.parseBool(response.message),
      reserveSeatActionMessage: this.parseString(response.message),
      balance: this.parseInt(response.balance),
      reserveTimer: this.parseString(response.message) ? 0 : this.parseInt(response.reservedTimer),
      minBuyIn: this.parseInt(response.minBuyIn),
      maxBuyIn: this.parseInt(response.maxBuyIn),
      reservedSeatId: this.parseInt(response.tableIndex)
    }
  }

  return {
    isReserved: false,
    reserveSeatActionMessage: null,
    balance: -1,
    reserveTimer: 0,
    minBuyIn: -1,
    maxBuyIn: -1,
    reservedSeatId: -1
  }
}

// function getAutoPostBBDetails(this: TableConnector, response) {
//   if (response) {
//     return {
//       autoPostBB: this.parseBool(response.autoPostBB),
//       showAutoPostBB: this.parseBool(response.autoPostBBButtonClicked)
//     }
//   }
//
//   return {
//     autoPostBB: null,
//     showAutoPostBB: null,
//   }
// }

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
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-reserve-seat`, getReservedSeatDetails.call(this, response))
  this.emit(`${eventType}-player-state-change`, getPlayerStateOnReserve.call(this, response))
  // this.emit(`${eventType}-auto-post-big-blind`, getAutoPostBBDetails.call(this, response))
}

function processUserReservedTimerAction(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-reserved-timer-action`, response)
}

function processUserReserveCancellation(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-cancel-reserved-seat`, cancelReservedSeat.call(this, response))
  this.emit(`${eventType}-player-state-change`, getPlayerStateOnCancellation.call(this, response))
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
