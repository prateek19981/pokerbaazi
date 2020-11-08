import { TourneyConnector } from '../../connector'

function processReJoinTable(this: TourneyConnector, response) {
  this.emit('game-re-join-table', response)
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
      sessionId: session.SESSION_ID
    }
  )

  processReJoinTable.call(this, response.classObj)
}

export default {
  requestMethod: reJoinTable,
}
