import { TourneyConnector } from '../../connector'

async function reJoinTable(this: TourneyConnector, tournamentId, gameType) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'TournamentJoinNowTableRequest', {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      userName: session.USERNAME,
      sessionId: session.SESSION_ID,
    }
  )

  if (response && response.classObj) {
    const table = response.classObj
    // return {
    //   id: table.id + '',
    //   roomId: +table.id,
    //   gameId: table.gameId,
    //   tournamentId: table.tournamentId,
    //   serverId: +table.serverId,
    //   lobbyId: table.lobbyId,
    //   gameType: table.gameType,
    //   serverURL: table.serverURL,
    //   maxPlayers: table.maxPlayers
    // }
  }
  return null
}

export default {
  requestMethod: reJoinTable,
}
