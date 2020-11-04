import { RegularTableConnector } from '@services'

const getUserStatisticsData = response => {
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

  return {
    userGameStatisticsDetails: {
      numberOfPlayedHands: response.playedHands,
      wonHands: response.wonHands,
      profit: +response.profit,
      showDown: response.showDown,
      noShowDown: response.noShowDown,
      flopSeen: response.flopSeen,
      flopSeenOnSB: response.flopSeenOnSB,
      flopSeenOnBB: response.flopSeenOnBB,
      flopSeenOther: response.flopSeenOther,
      totalBuyin: response.totalBuyin,
    },
  }
}

async function getUserStatistics(this: RegularTableConnector, roomId, gameType) {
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

  const response = await this._socket.emitAsync('request', request)

  // TODO: Remove below events once integrated with poker-table-view model

  this.emit('userStatistics', getUserStatisticsData(response.classObj))

  return getUserStatisticsData(response.classObj)
}

export default {
  requestMethod: getUserStatistics,
  // triggerAction: 'userStatisticsResponse',
}
