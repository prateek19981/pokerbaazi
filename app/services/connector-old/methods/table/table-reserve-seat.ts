import { TableConnector } from '../../connector'

async function tableReserveSeat(this: TableConnector, roomId, seatId, gameType, reserve) {
  const request = {
    type: 'ReservedRequest',
    classObj: {
      tableIndex: seatId,
      reserve: reserve,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableReserveSeat: ', err)
    return err
  }
}

function tableReserveSeatResponseHandler(response) {
  if (!response) {
    return {
      seatId: -1,
      isReserved: null,
      message: null,
      balance: -1,
      reserveTimer: -1,
      minBuyIn: -1,
      maxBuyIn: -1,
    }
  }

  const res: any = {}
  res.seatId = response.tableIndex
  res.isReserved = true
  res.message = response.message
  res.balance = response.balance
  res.reserveTimer = response.reservedTimer
  res.minBuyIn = response.minBuyin
  res.maxBuyIn = response.maxBuyin
  return res
}

function tableAutoPostBBResponseHandler(response) {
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
    console.error('Error at autoPostBBResponseHandler', err)
    return err
  }
  return res
}

export default {
  requestMethod: tableReserveSeat,
  triggerAction: 'UserSeatActionResponse:reservedaction',
  responseHandlers: [
    {
      processMethod: tableReserveSeatResponseHandler,
      mobxEventName: 'reserveSeat',
    },
    {
      processMethod: tableAutoPostBBResponseHandler,
      mobxEventName: 'autoPostBB',
    },
  ],
}
