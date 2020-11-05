import { LoginConnector } from '../../connector'

async function authenticate(this: LoginConnector, username, password) {

  const response = await this._socket.emitAsync
  (
    'loginRequest', {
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
  )

  this.emit('loginResponse', response)
  return response.classObj
}

export default {
  requestMethod: authenticate,
}
