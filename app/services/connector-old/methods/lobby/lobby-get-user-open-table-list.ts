import { LobbyConnector } from '../../connector'

async function getUserOpenTableList(this: LobbyConnector, lobbyId, gameType, gameId) {
  const request = {
    type: 'userPlayedTableRequest',
    classObj: {
      sessionId: this._session.SESSION_ID,
      userId: this._session.USER_ID,
      gameType: gameType,
      lobbyId: lobbyId,
      gameId: gameId,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at getUserOpenTableList: ', err)
    return err
  }
}

export default {
  requestMethod: getUserOpenTableList,
}
