import { LobbyConnector } from '../../connector'

function processLogout(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = {
    logoutDetails: source,
    timestamp: source.timestamp
  }

  this.fireDataEvent('lobby-logout', result)
}

function processAutoLogout(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = {
    logoutDetails: source,
    timestamp: source.timestamp
  }

  this.fireDataEvent('lobby-auto-logout', result)
}

async function logout(this: LobbyConnector) {

  const session = this.getSession()

  const response: any = await this.emitAsync(
    'LogoutRequest', {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: 1,
    }
  )

  processLogout.call(this, response)
  return null
}

export default {
  requestMethod: logout,
  responseHandlers: [{
    triggerAction: 'LogoutResponse',
    processMethod: processAutoLogout
  }]
}
