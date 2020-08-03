import { LobbyConnector } from '../../connector'

async function changeGameSettings(this: LobbyConnector, config, gameType) {
  const request = {
    type: 'ThemeEngineRequest',
    classObj: {
      themeEngineObject: {
        soundType: config.soundType,
        backGroundType: config.backGroundType,
        tableType: config.tableType,
        backCardType: config.backCardType,
        frontCardType: config.frontCardType,
        showHandStrength: config.showHandStrength,
        showBBDetails: config.showBBDetails,
        seatPreferenceDetails: config.seatPreferenceDetails,
        autoMuck: config.autoMuck,
        avatarImage: config.avatarImage,
        showAutoTableSwitching: config.showAutoTableSwitching,
      },
      userId: this._session.SESSION_ID,
      sessionId: this._session.USER_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('gameSettings', response)
  } catch (err) {
    console.error('Error at changeGameSettings: ', err)
    return err
  }
}

export default {
  requestMethod: changeGameSettings,
}
