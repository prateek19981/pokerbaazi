import { TourneyConnector } from '@services'

async function spectateTable(this: TourneyConnector, tableId, serverId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'TournamentObserveTableRequest',
    classObj: {
      tournamentId: '',
      tableId: tableId,
      gameType: gameType,
      userName: session.USERNAME,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  this.emit('tourneyObserveTableResponse', response)
  this.closeSocket()
}

export default {
  requestMethod: spectateTable,
}
