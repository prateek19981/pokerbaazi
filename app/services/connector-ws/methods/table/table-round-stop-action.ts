function resetGameTable(response) {
  return {
    userCards: [],
    isPlaying: false
  }
}

export default {
  triggerAction: 'RoundStopResponse',
  responseHandlers: [
    {
      processMethod: resetGameTable,
      mobxEventName: 'resetGameTable',
    },
  ],
}
