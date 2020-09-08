import { LobbyConnector } from '../../connector'

async function logout(this: LobbyConnector) {
  const session = this.getSession()

  const request = {
    type: 'LogoutRequest',
    classObj: {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: 1,
    },
  }

  await this._socket.emitAsync('request', request)
  this.closeSocket()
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
