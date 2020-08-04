import { LobbyConnector } from '../../connector'

async function getSimilarTable(this: LobbyConnector, tableId, gameType, lobbyId) {
  const request = {
    type: 'SimilarTablesRequest',
    classObj: {
      gameType: gameType,
      lobbyId: lobbyId,
      ofcTable: false,
      sessionId: this._session.SESSION_ID,
      tableId: tableId,
      userId: this._session.USER_ID,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('similarTableResponse', response)
  } catch (err) {
    console.error('Error at getSimilarTable: ', err)
    return err
  }
}

export default {
  requestMethod: getSimilarTable,
}
