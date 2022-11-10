import { TableConnector } from '@services'

function processSpectateTable(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { success: true, data: {} }
  result.data = {
    id: this.getId('table', this.parseString(source.id)),
    roomId: this.parseInt(source.id),
    serverId: this.parseInt(source.serverId),
    tourneyId: this.parseInt(source.tournamentId),
    gameType: this.parseInt(source.gameType),
    lobbyId: this.parseInt(source.lobbyId),
    serverUrl: this.parseString(source.serverURL),
    gameId: this.parseInt(source.gameId),
    maxPlayers: this.parseInt(source.maxPlayers),
    numberOfSeats: this.parseInt(source.maxPlayers),
    success: true,
  }

  return result
}

async function spectateTable(this: TableConnector, tableId, gameType, userName) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'TournamentObserveTableRequest', {
        tournamentId: '',
        tableId,
        gameType,
        userName,
        sessionId: session.SESSION_ID,
        userId: session.USER_ID,
      },
    )
    return processSpectateTable.call(this, response)
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: spectateTable
}
