const timeOut = 5000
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
  const timeout = setTimeout(() => {
    // console.error("No response")
    return new Error('Login request timed out')
  }, timeOut)

  await socket.emit('request', request, (err, response) => {
    clearTimeout(timeout)
    if (err) {
      console.error('Error', err)
      return err
    }
    try {
      const sessionResponse = JSON.parse(response)
      this.session = sessionResponse.classObj
      this.emit('loginResponse', sessionResponse)
    } catch (err) {
      console.error('Error parsing LoginRequest response: ', err)
      return err
    }
  })
}
export default {
  requestMethod: loginRequest,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
