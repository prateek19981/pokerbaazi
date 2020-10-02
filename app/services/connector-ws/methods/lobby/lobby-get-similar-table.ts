import { LobbyConnector } from '../../connector'

async function getSimilarTable(this: LobbyConnector, roomId, gameType, lobbyId) {
  const session = this.getSession()

  const request = {
    type: 'SimilarTablesRequest',
    classObj: {
      gameType: gameType,
      lobbyId: lobbyId,
      ofcTable: false,
      sessionId: session.SESSION_ID,
      tableId: roomId,
      userId: session.USER_ID,
    },
  }

  const response = await this._socket.emitAsync('request', request)

  return response.classObj.tableDetailsObj
}

export default {
  requestMethod: getSimilarTable,
}
