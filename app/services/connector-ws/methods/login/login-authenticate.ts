import { LoginConnector } from '../../connector'

async function authenticate(this: LoginConnector, username, password) {
  const request = {
    type: 'loginRequest',
    classObj: {
      userName: username,
      password: password,
      language: '',
      emailId: '',
      userId: '',
      sessionId: '',
      preSessionId: '',
      gameType: 1,
      mobileRequest: 0,
      deviceType: 1,
      appType: 1,
      deviceModel: 'NA',
    },
  }

  const sessionResponse = await this._socket.emitAsync('request', request)
  this.emit('loginResponse', sessionResponse)
  this.closeSocket()
  return sessionResponse.classObj
}

export default {
  requestMethod: authenticate,
}
