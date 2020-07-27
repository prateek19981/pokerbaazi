async function changeGameSettings(session, config, gameType) {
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
      userId: session.userId,
      sessionId: session.sessionId,
      gameType: gameType,
    },
  }
  await this.lobbySocket.emit('request', request, (err, data) => {
    if (err) {
      // console.error('Error: ', err)
      return err
    }
    this.emit('gameSettings', data)
  })
}
export default {
  requestMethod: changeGameSettings,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
