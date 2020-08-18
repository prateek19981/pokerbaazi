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
  console.log(request)
  try {
    const sessionResponse = await this._socket.emitAsync('request', request)
    console.log(sessionResponse)
    this.emit('loginResponse', sessionResponse)
    this.closeSocket()
    return sessionResponse.classObj
  } catch (err) {
    console.error('Error at authenticate', err)
    return err
  }
}

export default {
  requestMethod: authenticate,
}
