import { TableConnector } from '../../connector'

async function reserveSeat(this: TableConnector, roomId, seatId, gameType, reserve) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'ReservedRequest',
    classObj: {
      tableIndex: seatId,
      reserve: reserve,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

function getReservedSeatDetails(response) {
  if (!response) {
    return {
      newUserReserveSeatId: -1,
      isReserved: null,
      reserveSeatActionMessage: null,
      balance: -1,
      reserveTimer: -1,
      minBuyIn: -1,
      maxBuyIn: -1,
    }
  }

  return {
    newUserReserveSeatId: response.tableIndex,
    isReserved: !response.message,
    reserveSeatActionMessage: response.message,
    balance: response.balance,
    reserveTimer: response.reservedTimer,
    minBuyIn: response.minBuyIn,
    maxBuyIn: response.maxBuyIn,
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
  return { seatId: data.tableIndex, status: 4 }
}

export default {
  requestMethod: reserveSeat,
  triggerAction: 'UserSeatActionResponse:reservedaction',
  responseHandlers: [
    {
      processMethod: getReservedSeatDetails,
      mobxEventName: 'reserveSeat',
    },
    {
      processMethod: getAutoPostBBDetails,
      mobxEventName: 'autoPostBigBlind',
    },
    {
      processMethod: getPlayerState,
      mobxEventName: 'playerStateChange',
    },
  ],
}
