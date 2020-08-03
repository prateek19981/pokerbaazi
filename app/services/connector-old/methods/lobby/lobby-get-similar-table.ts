import { LobbyConnector } from '../../connector'

async function getSimilarTables(this: LobbyConnector, tableId, userId, gameType, lobbyId) {
  const request = {
    type: 'SimilarTablesRequest',
    classObj: {
      gameType: gameType,
      lobbyId: lobbyId,
      ofcTable: false,
      sessionId: this._session.SESSION_ID,
      tableId: tableId,
      userId: userId,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('similarTableResponse', response)
  } catch (err) {
    console.error('Error at getSimilarTables: ', err)
    return err
  }
}

export default {
  requestMethod: getSimilarTables,
}
