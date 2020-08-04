import { TourneyConnector } from '../../connector'

async function spectateTable(this: TourneyConnector, tableId, serverId, gameType) {
  const request = {
    type: 'TournamentObserveTableRequest',
    classObj: {
      tournamentId: '',
      tableId: tableId,
      gameType: gameType,
      userName: this.lobbyConnector._session.USERNAME,
      sessionId: this.lobbyConnector._session.SESSION_ID,
      userId: this.lobbyConnector._session.USER_ID,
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
