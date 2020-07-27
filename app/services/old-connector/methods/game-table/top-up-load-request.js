const extractInfo = response => {
  if (!response) {
    return [
      {
        balance: -1,
        topupLoad: -1,
        message: null,
      },
    ]
  }

  const res = {}
  res.balance = response.balance
  res.topupLoad = response.topupLoad
  res.message = response.message

  return res
}

async function topUpLoadRequest(session, roomId, index) {
  const request = {
    type: 'TopupLoadRequest',
    classObj: {
      tableIndex: index,
      override: 0,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from topUpLoadRequest', err)
      return err
    }

    try {
      data = JSON.parse(data)
      const res = extractInfo(data.classObj)
      this.emit('topUpLoad', res)
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}
export default {
  requestMethod: topUpLoadRequest,
  triggerAction: 'topUpLoadResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
