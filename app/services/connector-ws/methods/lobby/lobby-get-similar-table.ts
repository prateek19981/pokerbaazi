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

  try {
    const response = await this._socket.emitAsync('request', request)
    // this.emit('similarTableResponse', response)
    return response.classObj.tableDetailsObj
  } catch (err) {
    console.error('Error at getSimilarTable: ', err)
    return err
  }
}

export default {
  requestMethod: getSimilarTable,
}
