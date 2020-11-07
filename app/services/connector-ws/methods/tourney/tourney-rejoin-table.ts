import { TourneyConnector } from '../../connector'

function processReJoinTable(this: TourneyConnector, response) {
  this.emit('reJoinTable', response)
}

async function reJoinTable(this: TourneyConnector, tournamentId, gameType) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TournamentJoinNowTableRequest', {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      userName: session.USERNAME,
      sessionId: session.SESSION_ID,
    }
  )

  processReJoinTable.call(this, response.classObj)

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
  requestMethod: reJoinTable,
}
