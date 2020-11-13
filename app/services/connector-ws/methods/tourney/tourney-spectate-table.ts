import { TourneyConnector } from '@services'

function processSpectateTable(this: TourneyConnector, response: any) {
  // FIXME : Needs to be add processing logic.
  this.fireEvent('tourney-spectate-table', response)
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
}

export default {
  requestMethod: spectateTable
}
