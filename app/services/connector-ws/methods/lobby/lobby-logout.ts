import { LobbyConnector, DEFAULT_RESPONSE_TIMEOUT } from '../../connector'

async function logout(this: LobbyConnector) {

  const session = this.getSession()

  const response = await this._socket.emitAsync
  (
    'LogoutRequest', {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: 1,
    },
  )

  return true

}

function logoutResponseHandler(data) {
  return data
}

export default {
  requestMethod: logout,
  responseHandlers: [{
    triggerAction: 'LogoutResponse',
    mobxEventName: 'logout',
    processMethod: logoutResponseHandler,
  }]
}
