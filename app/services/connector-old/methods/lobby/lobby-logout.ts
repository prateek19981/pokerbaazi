import { LobbyConnector } from '../../connector'

async function logout(this: LobbyConnector, gameType) {
  const request = {
    type: 'LogoutRequest',
    classObj: {
      userId: this._session.USER_ID,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    this._session = null
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at Logout: ', err)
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
      mobxEventName: 'logoutResponse',
    },
  ],
}
