import {LoginConnector} from '../../connector'
import {delay} from "../../../../utils/delay";

async function authenticate(this: LoginConnector, username, password, authToken) {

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

  const socket = this.getSocket(authToken)

  socket.on('connect_error', (err) => console.log('connect_error: ', JSON.stringify(err)))

  // console.log(socket.protocol)
  // process.env.DEBUG='*'
  // console.log('process.env: ', process.env)
  // await delay(10000)

  try {
    const response = await socket.emitAsync('request', request)
    const sessionResponse = JSON.parse(response)
    this.emit('loginResponse', sessionResponse)
    return sessionResponse.classObj
  } catch (e) {
    console.error('Error', e)
  }

}

export default {
  requestMethod: authenticate,
}
