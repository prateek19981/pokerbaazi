import { TourneyConnector } from '../../connector'

function processReJoinTable(this: TourneyConnector, response: any) {
  const source = response.classObj

  const result = {
    id: this.getId('table', this.parseString(source.id)),
    roomId: this.parseInt(source.id),
    gameId: this.parseInt(source.gameId),
    tourneyId: this.parseInt(source.tournamentId),
    serverId: this.parseInt(source.serverId),
    lobbyId: this.parseInt(source.lobbyId),
    gameType: this.parseInt(source.gameType),
    serverUrl: this.parseString(source.serverURL),
    maxPlayers: this.parseInt(source.maxPlayers),
  }

  return result
}

async function reJoinTable(this: TourneyConnector, tourneyId, gameType, userName) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TournamentJoinNowTableRequest', {
      tournamentId: tourneyId,
      gameType: gameType,
      userId: session.USER_ID,
      userName: userName,
      sessionId: session.SESSION_ID
    }
  )

  return processReJoinTable.call(this, response)
}

export default {
  requestMethod: reJoinTable,
}
