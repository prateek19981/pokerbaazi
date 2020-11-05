import { LobbyConnector, RESPONSE_TIMEOUT } from '../../connector'

function getGameSettings(response) {
  if (!response) return {}

  function getGameSettingsParams() {
    return ['avatarImage', 'soundType', 'backGroundType', 'tableType', 'backCardType', 'frontCardType', 'showBBDetails', 'showHandStrength', 'autoMuck']
  }

  const res: any = {}
  getGameSettingsParams().map(ele => {
    res[ele] = response.themeEngineObject[ele]
  })
  res.userId = response.userId
  res.showTableSwitching = response.themeEngineObject.showAutoTableSwitching
  res.seatPreference = response.themeEngineObject.seatPreferenceDetails
  res.updatePlayerNotes = 0 // Do not have this param in older server response

  return res
}

async function updateGameSettings(this: LobbyConnector, config, gameType) {
  const session = this.getSession()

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
      userId: session.SESSION_ID,
      sessionId: session.USER_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleGameSettings = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('updatedGameSettings', handleGameSettings)

      reject(new Error('Game settings not received!'))
    }, RESPONSE_TIMEOUT)

    this.once('updatedGameSettings', handleGameSettings)
  })
}

export default {
  requestMethod: updateGameSettings,
  responseHandlers: [{
    triggerAction: 'ThemeEngineResponse',
    mobxEventName: 'updatedGameSettings',
    processMethod: getGameSettings,
  }]
}
