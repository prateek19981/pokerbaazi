import { LobbyConnector } from '../../connector'

function processLogout (this: LobbyConnector, response, isAutoResponse) {
  const data = {
    logoutDetails: response,
    timestamp: response.timestamp
  }

  const eventType = isAutoResponse ? 'lobby-auto' : 'lobby'
  this.fireEvent(`${eventType}-logout`, data)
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
      processMethod: processLogout.bind(false)
    }]
  )
}

export default {
  requestMethod: logout,
  responseHandlers: [{
    triggerAction: 'LogoutResponse',
    processMethod: processLogout.bind(true)
  }]
}
