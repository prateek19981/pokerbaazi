function resetGameTable(response) {
  return {
    userCards: [],
    isPlaying: false
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundStopResponse',
    mobxEventName: 'resetGameTable',
    processMethod: resetGameTable,
  }],
}
