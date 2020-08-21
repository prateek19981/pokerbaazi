import { TableConnector } from '../../connector'

const extractInfo = response => {
  if (!response) {
    return {
      userGameStatisticsDetails: {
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

  const res: any = {}
  res.numberOfPlayedHands = response.playedHands
  res.wonHands = response.wonHands
  res.profit = +response.profit
  res.showDown = response.showDown
  res.noShowDown = response.noShowDown
  res.flopSeen = response.flopSeen
  res.flopSeenOnSB = response.flopSeenOnSB
  res.flopSeenOnBB = response.flopSeenOnBB
  res.flopSeenOther = response.flopSeenOther
  res.totalBuyin = response.totalBuyin

  return { userGameStatisticsDetails: res }
}

async function getUserStatistics(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'UserStatisticsRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('userStatistics', extractInfo(response.classObj))
  } catch (err) {
    console.error('Error at getUserStatistics: ', err)
    return err
  }
}

export default {
  requestMethod: getUserStatistics,
  triggerAction: 'userStatisticsResponse',
}
