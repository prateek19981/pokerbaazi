const extractInfo = response => {
  if (!response) {
    return [
      {
        showCardNo1: null,
        showCardNo2: null,
      },
    ]
  }
  const res = []
  res.push(response.showCardNo1)
  res.push(response.showCardNo2)
  res.push(response.showCardNo3)
  res.push(response.showCardNo4)
  res.push(response.showCardNo5)

  return res
}

async function showCardRequest(session, roomId, showCardNo1, showCardNo2) {
  const request = {
    type: 'ShowCardRequest',
    classObj: {
      showCardNo1: showCardNo1,
      showCardNo2: showCardNo2,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from showCardRequest', err)
      return err
    }

    try {
      data = JSON.parse(data)
      this.emit('showCards', extractInfo(data.classObj))
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}
export default {
  requestMethod: showCardRequest,
  triggerAction: 'showCardResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
