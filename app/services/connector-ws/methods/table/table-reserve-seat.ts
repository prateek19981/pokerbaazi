import { TableConnector } from '../../connector'

let requestedSeatId = -1

function getReservedSeatDetails(this: TableConnector, response) {
  if (!response || (response.tableIndex !== requestedSeatId && !response.calledFromWaitList)) {
    return {
      isReserved: null,
      reserveSeatActionMessage: null,
      balance: -1,
      reserveTimer: 0,
      minBuyIn: -1,
      maxBuyIn: -1,
      reservedSeatId: -1,
    }
  }

  return {
    isReserved: !response.message,
    reserveSeatActionMessage: this.parseString(response.message),
    balance: this.parseInt(response.balance),
    reserveTimer: response.message ? 0 : this.parseInt(response.reservedTimer),
    minBuyIn: this.parseInt(response.minBuyIn),
    maxBuyIn: this.parseInt(response.maxBuyIn),
    reservedSeatId: this.parseInt(response.tableIndex),
  }
}

function getAutoPostBBDetails(this: TableConnector, response) {
  if (response) {
    return {
      autoPostBB: response.autoPostBB,
      showAutoPostBB: response.autoPostBBButtonClicked
    }
  }

  return {
    autoPostBB: null,
    showAutoPostBB: null,
  }
}

function getPlayerState(this: TableConnector, data) {
  return { seatId: this.parseInt(data.tableIndex), status: 4 }
}

function processReserveSeatAction(this: TableConnector, response) {
  this.emit('reserveSeat', getReservedSeatDetails.call(this, response))
  this.emit('autoPostBigBlind', getAutoPostBBDetails.call(this, response))
  this.emit('playerStateChange', getPlayerState.call(this, response))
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
      processMethod: processReserveSeatAction,
    }]
  )

  return true

}
export default {
  requestMethod: reserveSeat,
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedaction',
    processMethod: processReserveSeatAction,
  }]
}
