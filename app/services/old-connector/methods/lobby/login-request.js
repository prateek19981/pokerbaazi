const RESPONSE_TIMEOUT = 5000

async function loginRequest(username, password, sessionId) {
  const socket = await this.getLoginSocket(sessionId)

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
    return new Error('Login request timed out')
  }, RESPONSE_TIMEOUT)
  console.log('outside')
  try {
    const res = await socket.emitAsync('request', request)
    console.log(res, 'res')
  } catch (e) {
    console.info('Error', e)
  }
}

// , (err, response) => {
//   clearTimeout(responseTimeout)
//   console.log('inside')
//   if (err) {
//     console.error('Error', err)
//     return err
//   }
//
//   try {
//     const sessionResponse = JSON.parse(response)
//     this.session = sessionResponse.classObj
//     console.log('sessionResponse', sessionResponse)
//     this.emit('loginResponse', sessionResponse)
//   } catch (err) {
//     console.error('Error parsing LoginRequest response: ', err)
//     return err
//   }
// }
export default {
  requestMethod: loginRequest,
}
