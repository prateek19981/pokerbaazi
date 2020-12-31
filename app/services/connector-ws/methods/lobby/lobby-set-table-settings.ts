import { LobbyConnector } from '../../connector'

function processTableSettings(this: LobbyConnector, response: any) {
  const source = response.classObj

  const gameState = {
    // backCardType: this.parseInt(source.backCardType),
    // backgroundType: this.parseInt(source.backGroundType),
    // frontCardType: this.parseInt(source.frontCardType),
    // showBBDetails: this.parseBool(source.showBBDetails),
    // sound: this.parseBool(source.soundType),
    autoMuck: this.parseBool(source.themeEngineObject.autoMuck),
    showHandStrength: this.parseBool(source.themeEngineObject.showHandStrength),
    timestamp: source.timestamp
  }

  this.fireDataEvent('lobby-table-settings', gameState)
}

async function setTableSettings(this: LobbyConnector, autoMuck: boolean, showHandStrength: boolean) {
  const session = this.getSession()

  const response: any = await this.emitAsync(
    'ThemeEngineRequest', {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: 1,
      themeEngineObject: {
        seatPreferenceDetails: null,
        avatarImage: 1,
        showAutoTableSwitching: 1,
        tableType: 1,
        backCardType: 1,
        backGroundType: 1,
        frontCardType: 1,
        showBBDetails: 1,
        soundType: 1,
        showHandStrength: showHandStrength ? 1 : 0,
        autoMuck: autoMuck ? 1 : 0,
      }
    }, [{
      triggerAction: 'ThemeEngineResponse',
      processMethod: processTableSettings
    }]
  )
}

export default {
  requestMethod: setTableSettings,
  responseHandlers: [{
    triggerAction: 'ThemeEngineResponse',
    processMethod: processTableSettings
  }]
}
