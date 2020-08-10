import { LobbyConnector } from '../../connector'

async function getUserOpenTableList(this: LobbyConnector, lobbyId, gameType, gameId) {
  const session = this.getSession()
  const socket = this.getSocket()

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

  try {
    await socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at getUserOpenTableList: ', err)
    return err
  }
}

export default {
  requestMethod: getUserOpenTableList,
}
