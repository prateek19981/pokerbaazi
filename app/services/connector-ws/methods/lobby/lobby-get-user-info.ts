import { LobbyConnector } from '@services'

function processUserInfo(this: LobbyConnector, response: any) {
  const source = response.classObj

  if (source.themeEngineObject) {

    return {
      success: true,
      userBalance: this.parseFloat(source.realTotalBalance),
      autoMuck: this.parseBool(source.themeEngineObject.autoMuck),
      showHandStrength: this.parseBool(source.themeEngineObject.showHandStrength),
      totalPlayers: this.parseInt(source.totalPlayers),
      totalTournaments: this.parseInt(source.totalTournaments)
    }

  } else {
    return null
  }

}

async function getUserInfo(this: LobbyConnector, appType, authToken, deviceType, gameType, sessionId, mobileRequest) {

  try {
    const response: any = await this.emitAsync(
      'PlayerInfoRequest', {
        appType: appType,
        authToken: authToken,
        deviceType: deviceType,
        gameType: gameType,
        sessionId: sessionId,
        mobileRequest: mobileRequest,
      })
    return processUserInfo.call(this, response)
  } catch {
    return { success: false }
  }

}

export default {
  requestMethod: getUserInfo
}
