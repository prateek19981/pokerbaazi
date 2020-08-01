async function tableTopUpRequest(roomId, topUpAmount) {
  const request = {
    type: 'TopupRequest',
    classObj: {
      topupAmount: topUpAmount,
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
}

function tableTopUpResponseHandler(response) {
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
  requestMethod: tableTopUpRequest,
  triggerAction: 'TopupResponse',
  responseHandlers: [
    {
      processMethod: tableTopUpResponseHandler,
      mobxEventName: 'topUp',
    },
  ],
}
