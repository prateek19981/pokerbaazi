async function topUpRequest(session, roomId, topUpAmount) {
  const request = {
    type: 'TopupRequest',
    classObj: {
      topupAmount: topUpAmount,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
}

function topUpResponseHandler(response) {
  if (!response) {
    return {
      addedChip: -1,
      currentTableAmount: -1,
      message: null,
    }
  }

  const res = {}
  res.addedChip = response.addedChip
  res.currentTableAmount = response.currentTableAmount
  res.message = response.message
  return res
}
export default {
  requestMethod: topUpRequest,
  triggerAction: 'TopupResponse',
  responseHandlers: [
    {
      processMethod: topUpResponseHandler,
      mobxEventName: 'topUp',
    },
  ],
}
