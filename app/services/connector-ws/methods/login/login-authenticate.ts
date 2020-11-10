import { LoginConnector } from '../../connector'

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

  // Exceptional case - should return value
  return response.classObj ? response.classObj : null

}

export default {
  requestMethod: authenticate
}
