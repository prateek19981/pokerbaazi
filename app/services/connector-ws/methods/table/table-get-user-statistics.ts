import { TableConnector } from '@services'

function getUserStatisticsData(this: TableConnector, response) {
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
      numberOfPlayedHands: this.parseInt(response.playedHands),
      wonHands: this.parseInt(response.wonHands),
      profit: this.parseInt(response.profit),
      showDown: this.parseInt(response.showDown),
      noShowDown: this.parseInt(response.noShowDown),
      flopSeen: this.parseInt(response.flopSeen),
      flopSeenOnSB: this.parseInt(response.flopSeenOnSB),
      flopSeenOnBB: this.parseInt(response.flopSeenOnBB),
      flopSeenOther: this.parseInt(response.flopSeenOther),
      totalBuyin: this.parseInt(response.totalBuyin),
    },
  }
}

async function getUserStatistics(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'UserStatisticsRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    }
  )

  // FIXME: Remove below events once integrated with poker-table-view model

  // this.emit('userStatistics', getUserStatisticsData.call(this, response.classObj))

  // return getUserStatisticsData(response.classObj)
}

export default {
  requestMethod: getUserStatistics,
  // triggerAction: 'userStatisticsResponse',
}
