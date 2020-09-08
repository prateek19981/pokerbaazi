import { LobbyConnector } from '../../connector'

async function getUserOpenTableList(this: LobbyConnector, lobbyId, gameType, gameId) {
  const session = this.getSession()

  const request = {
    type: 'userPlayedTableRequest',
    classObj: {
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
      gameType: gameType,
      lobbyId: lobbyId,
      gameId: gameId,
    },
  }

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: getUserOpenTableList,
}
