import { LobbyConnector } from '../../connector'

async function getSimilarTable(this: LobbyConnector, tableId, gameType, lobbyId) {
  const session = this.getSession()

  const request = {
    type: 'SimilarTablesRequest',
    classObj: {
      gameType: gameType,
      lobbyId: lobbyId,
      ofcTable: false,
      sessionId: session.SESSION_ID,
      tableId: tableId,
      userId: session.USER_ID,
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
