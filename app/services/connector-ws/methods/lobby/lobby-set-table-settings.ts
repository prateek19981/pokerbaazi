import { LobbyConnector } from '../../connector'

async function setTableSettings(this: LobbyConnector, autoMuck: boolean, showHandStrength: boolean, avatarId?: number, usernameUpdated?:boolean) {
  const session = this.getSession()

  await this.emitAsync(
    'ThemeEngineRequest', {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: 1,
      themeEngineObject: {
        seatPreferenceDetails: null,
        avatarImage: avatarId || 1,
        showAutoTableSwitching: 1,
        tableType: 1,
        backCardType: 1,
        backGroundType: 1,
        frontCardType: 1,
        showBBDetails: 0,
        soundType: 1,
        showHandStrength: showHandStrength ? 1 : 0,
        autoMuck: autoMuck ? 1 : 0,
        usernameUpdated: usernameUpdated ? 1 : 0
      }
    }
  )
}

export default {
  requestMethod: setTableSettings,
}
