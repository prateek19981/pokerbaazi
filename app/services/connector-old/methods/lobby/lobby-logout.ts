import { LobbyConnector } from '../../connector'

async function logout(this: LobbyConnector, gameType) {
  const session = this.getSession()
   const socket = this.getSocket()

  const request = {
    type: 'LogoutRequest',
    classObj: {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    // this._session = null
    await socket.emitAsync('request', request)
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
  triggerAction: 'logoutResponse',
  responseHandlers: [
    {
      processMethod: logoutResponseHandler,
      mobxEventName: 'logout',
    },
  ],
}
