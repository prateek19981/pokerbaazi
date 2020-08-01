async function tableReserveSeatRequest(session, roomId, seatId) {
  const request = {
    type: 'ReservedRequest',
    classObj: {
      tableIndex: seatId,
      reserve: true,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}

function tableReserveSeatResponseHandler(response) {
  if (!response) {
    return {
      seatId: -1,
      isReserved: null,
      message: null,
      balance: -1,
      reserveTimer: -1,
      minBuyin: -1,
      maxBuyin: -1,
    }
  }

  const res = {}
  res.seatId = response.tableIndex
  res.isReserved = true
  res.message = response.message
  res.balance = response.balance
  res.reserveTimer = response.reservedTimer
  res.minBuyin = response.minBuyin
  res.maxBuyin = response.maxBuyin
  return res
}

function tableAutoPostBBResponseHandler(response) {
  if (!response) {
    return {
      autoPostBB: null,
      showAutoPostBB: null,
    }
  }

  const res = {}
  try {
    res.autoPostBB = response.autoPostBB
    res.showAutoPostBB = response.autoPostBBButtonClicked
  } catch (e) {
    console.error('Error at autoPostBBResponseHandler', e)
  }
  return res
}

export default {
  requestMethod: tableReserveSeatRequest,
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
