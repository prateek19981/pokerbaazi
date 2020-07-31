const RESPONSE_TIMEOUT = 5000
async function loginRequest(username, password) {
  const socket = this.getLoginSocket()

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
  const responseTimeout = setTimeout(() => {
    console.error('No response')
    return new Error('Login request timed out')
  }, RESPONSE_TIMEOUT)

  await socket.emitAsync('request', request, (err, response) => {
    clearTimeout(responseTimeout)

    if (err) {
      console.error('Error', err)
      return err
    }

    try {
      const sessionResponse = JSON.parse(response)
      this.session = sessionResponse.classObj
      console.log(sessionResponse)
      this.emit('loginResponse', sessionResponse)
    } catch (err) {
      console.error('Error parsing LoginRequest response: ', err)
      return err
    }
  })
}

export default {
  requestMethod: loginRequest,
}
