import { TourneyConnector } from '../../connector'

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

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('tourneyObserveTableResponse', response)
    this.closeSocket()
  } catch (err) {
    console.error('Error at spectateTable: ', err)
    return err
  }
}

export default {
  requestMethod: spectateTable,
}
