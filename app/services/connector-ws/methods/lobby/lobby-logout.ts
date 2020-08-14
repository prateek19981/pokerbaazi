import { LobbyConnector } from '../../connector'

async function logout(this: LobbyConnector, gameType) {
  const session = this.getSession()

  const request = {
    type: 'LogoutRequest',
    classObj: {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
    this.closeSocket()
  } catch (err) {
    console.error('Error at logout: ', err)
    return err
  }
}

function logoutResponseHandler(data) {
  return data
}

export default {
  requestMethod: logout,
  triggerAction: 'LogoutResponse',
  responseHandlers: [
    {
      processMethod: logoutResponseHandler,
      mobxEventName: 'logout',
    },
  ],
}
