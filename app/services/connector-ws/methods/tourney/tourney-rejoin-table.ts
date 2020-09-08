import { TourneyConnector } from '../../connector'

async function reJoinTable(this: TourneyConnector, tournamentId, serverId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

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
  this.emit('tourneyReJoinTableResponse', response)
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: reJoinTable,
}
