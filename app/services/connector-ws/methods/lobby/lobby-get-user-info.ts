import { LobbyConnector } from '@services'

function processUserInfo(this: LobbyConnector, response: any) {
  const source = response.classObj
  // console.log('response', JSON.stringify(response))
}

async function getUserInfo(this: LobbyConnector, appType, authToken, deviceType, gameType, sessionId, mobileRequest) {

  const response: any = await this.emitAsync(
    'PlayerInfoRequest', {
      appType: appType,
      authToken: authToken,
      deviceType: deviceType,
      gameType: gameType,
      sessionId: sessionId,
      mobileRequest: mobileRequest
    }
  )

  return processUserInfo.call(this, response)

}

export default {
  requestMethod: getUserInfo
}
