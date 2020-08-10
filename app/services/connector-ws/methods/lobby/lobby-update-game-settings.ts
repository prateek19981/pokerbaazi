import { LobbyConnector } from '../../connector'

function updateGameSettingsResponseHandler(response) {
  if (!response) {
    return {
      userId: null,
      avatarImage: null,
      soundType: null,
      backGroundType: null,
      tableType: null,
      backCardType: null,
      frontCardType: null,
      showBBDetails: null,
      showHandStrength: null,
      showTableSwitching: null,
      seatPreference: null,
      autoMuck: null,
      updatePlayerNotes: null,
    }
  }

  function getGameSettingsParams() {
    return [
      'avatarImage',
      'soundType',
      'backGroundType',
      'tableType',
      'backCardType',
      'frontCardType',
      'showBBDetails',
      'showHandStrength',
      'autoMuck',
    ]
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

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at updateGameSettings: ', err)
    return err
  }
}

export default {
  requestMethod: updateGameSettings,
  triggerAction: 'ThemeEngineResponse',
  responseHandlers: [
    {
      processMethod: updateGameSettingsResponseHandler,
      mobxEventName: 'updatedGameSettings',
    },
  ],
}
