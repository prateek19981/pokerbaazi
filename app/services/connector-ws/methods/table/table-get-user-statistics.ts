import { TableConnector } from '@services'

function processUserStatisticsData(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { gameStats: { } }

  result.gameStats = {
    numberOfPlayedHands: this.parseInt(response.playedHands),
    wonHands: this.parseInt(response.wonHands),
    profit: this.parseInt(response.profit),
    showDown: this.parseInt(response.showDown),
    noShowDown: this.parseInt(response.noShowDown),
    flopSeen: this.parseInt(response.flopSeen),
    flopSeenOnSB: this.parseInt(response.flopSeenOnSB),
    flopSeenOnBB: this.parseInt(response.flopSeenOnBB),
    flopSeenOther: this.parseInt(response.flopSeenOther),
    totalBuyin: this.parseInt(response.totalBuyin)
  }

  result.timestamp = source.timestamp

  // this.fireEvent('table-user-statistics-response', result)
  this.fireEvent('table-user-statistics-response', result)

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

  processUserStatisticsData.call(this, response)
}

export default {
  requestMethod: getUserStatistics
}
