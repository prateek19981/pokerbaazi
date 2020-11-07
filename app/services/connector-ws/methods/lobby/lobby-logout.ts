import { LobbyConnector } from '../../connector'

function processLogout (this: LobbyConnector, response) {
  const data = {
    logoutDetails: response,
    timestamp: response.timestamp
  }
  this.emit('logout', data)
}

async function logout(this: LobbyConnector) {

  const session = this.getSession()

  const response: any = await this.emitAsync(
    'LogoutRequest', {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: 1,
    }, [{
      triggerAction: 'LogoutResponse',
      processMethod: processLogout,
    }]
  )
}

export default {
  requestMethod: logout,
  responseHandlers: [{
    triggerAction: 'LogoutResponse',
    processMethod: processLogout,
  }]
}
