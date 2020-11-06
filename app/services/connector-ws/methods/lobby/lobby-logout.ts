import { LobbyConnector } from '../../connector'

function processLogout (this: LobbyConnector, data) {
  this.emit('logout', data)
}

async function logout(this: LobbyConnector) {

  const session = this.getSession()

  const response = await this._socket.emitAsync(
    'LogoutRequest', {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: 1,
    }, [{
      triggerAction: 'LogoutResponse',
      mobxEventName: 'logout',
      processMethod: processLogout,
    }]
  )

  return true

}

export default {
  requestMethod: logout,
  responseHandlers: [{
    triggerAction: 'LogoutResponse',
    mobxEventName: 'logout',
    processMethod: processLogout,
  }]
}
