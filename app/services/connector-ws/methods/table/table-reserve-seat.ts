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

  const response = await this._socket.emitAsync('request', request)
}

function reserveSeatResponseHandler(response) {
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

  const res: any = {}
  res.newUserReserveSeatId = response.tableIndex
  res.isReserved = !response.message

  // function getMessage() {
  //   if (!response.message) return null
  //   const toLowercase = response.message.lowerCase()
  //   return toLowercase.charAt(0).upperCase() + toLowercase.slice(1)
  // }

  res.reserveSeatActionMessage = response.message
  res.balance = response.balance
  res.reserveTimer = response.reservedTimer
  res.minBuyIn = response.minBuyIn
  res.maxBuyIn = response.maxBuyIn

  return res
}

function autoPostBBResponseHandler(response) {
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

function playerStateChangeHandler(data) {
  return { seatId: data.tableIndex, status: 4 }
}

export default {
  requestMethod: reserveSeat,
  triggerAction: 'UserSeatActionResponse:reservedaction',
  responseHandlers: [
    {
      processMethod: reserveSeatResponseHandler,
      mobxEventName: 'reserveSeat',
    },
    {
      processMethod: autoPostBBResponseHandler,
      mobxEventName: 'autoPostBigBlind',
    },
    {
      processMethod: playerStateChangeHandler,
      mobxEventName: 'playerStateChange',
    },
  ],
}
