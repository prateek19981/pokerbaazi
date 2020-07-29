async function reserveSeatRequest(session, roomId, seatId) {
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
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}

function reserveSeatResponseHandler(response) {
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
function autoPostBBResponseHandler(response) {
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
  requestMethod: reserveSeatRequest,
  triggerAction: 'UserSeatActionResponse:reservedaction',
  responseHandlers: [
    {
      processMethod: reserveSeatResponseHandler,
      mobxEventName: 'reserveSeat',
    },
    {
      processMethod: autoPostBBResponseHandler,
      mobxEventName: 'autoPostBB',
    },
  ],
}
