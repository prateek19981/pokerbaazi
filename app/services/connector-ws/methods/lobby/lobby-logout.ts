import { LobbyConnector, RESPONSE_TIMEOUT } from '../../connector'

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

  return new Promise((resolve, reject) => {

    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleLogout = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('logout', handleLogout)
      reject(new Error('Logout failed!'))
    }, RESPONSE_TIMEOUT)

    this.once('logout', handleLogout)
  })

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
