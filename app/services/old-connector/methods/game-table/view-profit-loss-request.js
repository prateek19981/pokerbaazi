const extractInfo = response => {
  if (!response.usersProfitLossList) {
    return {
      userProfitList: {
        userName: -1,
        profit: -1,
      },
    }
  }

  const res = []
  response.usersProfitLossList.map(ele => {
    res.push({ userName: ele.userId, profit: ele.profit })
  })
  return { userProfitList: res }
}

async function userProfitLossRequest(session, roomId) {
  const request = {
    type: 'UsersProfitLossRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  await socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from userProfitLossRequest', err)
      return err
    }

    try {
      data = JSON.parse(data)
      this.emit('usersProfitLoss', extractInfo(data.classObj))
    } catch (err) {
      console.error('Error from userProfitLossRequest: ', err)
      return err
    }
  })
}
export default {
  requestMethod: userProfitLossRequest,
  triggerAction: 'userProfitLossResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
