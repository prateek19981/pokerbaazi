import { TableConnector } from '@services'

function processUserStatisticsData(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { success: true, gameStats: { } }

  result.gameStats = {
    numberOfPlayedHands: this.parseInt(source.playedHands),
    wonHands: this.parseInt(source.wonHands),
    profit: this.parseFloat(source.profit),
    showDown: this.parseInt(source.showDown),
    noShowDown: this.parseInt(source.noShowDown),
    flopSeen: this.parseInt(source.flopSeen),
    flopSeenOnSB: this.parseInt(source.flopSeenOnSB),
    flopSeenOnBB: this.parseInt(source.flopSeenOnBB),
    flopSeenOther: this.parseInt(source.flopSeenOther),
    totalBuyin: this.parseInt(source.totalBuyin)
  }

  return result
}

async function getUserStatistics(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'UserStatisticsRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
      },
    )

    return processUserStatisticsData.call(this, response)
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: getUserStatistics
}
