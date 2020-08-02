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

async function tableUserProfitLossRequest(session, roomId) {
  const request = {
    type: 'UsersProfitLossRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from userProfitLossRequest', err)
      return err
    }

    try {
      data = JSON.parse(data)
      this.emit('tableUsersProfitLoss', extractInfo(data.classObj))
    } catch (err) {
      console.error('Error from userProfitLossRequest: ', err)
      return err
    }
  })
}

export default {
  requestMethod: tableUserProfitLossRequest,
  triggerAction: 'userProfitLossResponse',
}
