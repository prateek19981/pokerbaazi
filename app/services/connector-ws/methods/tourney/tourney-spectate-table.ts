import { TourneyConnector } from '@services'

function processSpectateTable(this: TourneyConnector, response) {
  this.emit('spectateTable', response)
}

async function spectateTable(this: TourneyConnector, tableId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TournamentObserveTableRequest', {
      tournamentId: '',
      tableId: tableId,
      gameType: gameType,
      userName: session.USERNAME,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID
    }
  )

  processSpectateTable.call(this, response.classObj)

  // if (response && response.classObj) {
  //   const table = response.classObj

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
  // }
  return null

}

export default {
  requestMethod: spectateTable,
}
