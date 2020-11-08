import { LoginConnector } from '../../connector'

function processLoginDetails(this: LoginConnector, response) {
  this.emit('game-login-response', response)
}

async function authenticate(this: LoginConnector, username, password) {

  const response: any = await this.emitAsync(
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
      deviceModel: 'NA'
    }
  )

  processLoginDetails.call(this, response)
}

export default {
  requestMethod: authenticate
}
