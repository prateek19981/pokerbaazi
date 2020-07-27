const extractInfo = response => {
  if (!response) {
    return {
      userStats: {
        playedHands: -1,
        wonHands: -1,
        profit: -1,
        showDown: -1,
        noShowDown: -1,
        flopSeen: -1,
        flopSeenOnSB: -1,
        flopSeenOnBB: -1,
        flopSeenOther: -1,
        totalBuyin: -1,
      },
    }
  }
  const res = {}
  res.playedHands = response.playedHands
  res.wonHands = response.wonHands
  res.profit = response.profit
  res.showDown = response.showDown
  res.noShowDown = response.noShowDown
  res.flopSeen = response.flopSeen
  res.flopSeenOnSB = response.flopSeenOnSB
  res.flopSeenOnBB = response.flopSeenOnBB
  res.flopSeenOther = response.flopSeenOther
  res.totalBuyin = response.totalBuyIn
  return { userStats: res }
}

async function userStatisticsRequest(session, roomId) {
  const request = {
    type: 'UserStatisticsRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  await socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }

    try {
      data = JSON.parse(data)
      this.emit('userStatistics', extractInfo(data.classObj))
    } catch (err) {
      console.error('Error: ', err)
      return err
    }
  })
}
export default {
  requestMethod: userStatisticsRequest,
  triggerAction: 'userStatisticsResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
