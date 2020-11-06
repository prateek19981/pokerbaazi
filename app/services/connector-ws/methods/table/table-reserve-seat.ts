import { TableConnector } from '../../connector'

let requestedSeatId = -1

async function reserveSeat(this: TableConnector, seatId, gameType, reserve) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  requestedSeatId = seatId

  const response = await this._socket.emitAsync(
    'ReservedRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      tableIndex: seatId,
      reserve: reserve,
      sessionId: session.SESSION_ID,
    }
  )

  return true

}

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
    reserveTimer: response.message ? 0 : response.reservedTimer,
    minBuyIn: this.parseInt(response.minBuyIn),
    maxBuyIn: this.parseInt(response.maxBuyIn),
    reservedSeatId: this.parseInt(response.tableIndex),
  }
}

function getAutoPostBBDetails(this: TableConnector, response) {
  if (!response) {
    return {
      autoPostBB: null,
      showAutoPostBB: null,
    }
  }

  return {
    autoPostBB: response.autoPostBB,
    showAutoPostBB: response.autoPostBBButtonClicked,
  }
}

function getPlayerState(this: TableConnector, data) {
  return { seatId: this.parseInt(data.tableIndex), status: 4 }
}

export default {
  requestMethod: reserveSeat,
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedaction',
    mobxEventName: 'reserveSeat',
    processMethod: getReservedSeatDetails,
  }, {
    triggerAction: 'UserSeatActionResponse:reservedaction',
    mobxEventName: 'autoPostBigBlind',
    processMethod: getAutoPostBBDetails,
  }, {
    triggerAction: 'UserSeatActionResponse:reservedaction',
    mobxEventName: 'playerStateChange',
    processMethod: getPlayerState,
  }]
}
