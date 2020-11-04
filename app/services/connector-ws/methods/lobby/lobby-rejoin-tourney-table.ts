import { LobbyConnector } from '../../connector'

async function rejoinTourneyTable(this: LobbyConnector, tournamentId, gameType) {
  const session = this.getSession()

  const request = {
    type: 'TournamentJoinNowTableRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      userName: session.USERNAME,
      sessionId: session.SESSION_ID,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  return response
  // this.emit('joinTourneyTableResponse', response)
}

export default {
  requestMethod: rejoinTourneyTable,
}
