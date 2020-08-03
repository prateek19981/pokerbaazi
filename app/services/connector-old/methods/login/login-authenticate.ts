import { LoginConnector } from '../../connector'

async function authenticate(this: LoginConnector, username, password, authToken, gameType) {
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
      gameType: gameType,
      mobileRequest: 0,
      deviceType: 1,
      appType: 1,
      deviceModel: 'NA',
    },
  }

  const socket = this.getSocket(authToken)

  try {
    const response = await socket.emitAsync('request', request)
    const sessionResponse = JSON.parse(response)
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
