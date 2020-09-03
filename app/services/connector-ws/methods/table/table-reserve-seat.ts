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

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at reserveSeat: ', err)
    return err
  }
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

  const res: any = {}

  try {
    res.autoPostBB = response.autoPostBB
    res.showAutoPostBB = response.autoPostBBButtonClicked
  } catch (err) {
    console.error('Error at autoPostBBResponseHandler: ', err)
    return err
  }
  return res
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
  ],
}
