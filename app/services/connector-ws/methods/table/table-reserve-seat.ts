import { TableConnector } from '../../connector'

let requestedSeatId = -1

function getReservedSeatDetails(response) {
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
    reserveSeatActionMessage: response.message,
    balance: response.balance,
    reserveTimer: response.message ? 0 : response.reservedTimer,
    minBuyIn: response.minBuyIn,
    maxBuyIn: response.maxBuyIn,
    reservedSeatId: response.tableIndex,
  }
}

function getAutoPostBBDetails(response) {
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

function getPlayerState(data) {
  return { userSeatId: data.tableIndex, status: 4 }
}

function processReserveSeatAction(this: TableConnector, response) {
  this.emit('reserveSeat', getReservedSeatDetails(response))
  this.emit('autoPostBigBlind', getAutoPostBBDetails(response))
  this.emit('playerStateChange', getPlayerState(response))
}

async function reserveSeat(this: TableConnector, roomId, seatId, gameType, reserve) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  requestedSeatId = seatId

  const response: any = await this.emitAsync(
    'ReservedRequest', {
      tableIndex: seatId,
      reserve: reserve,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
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
