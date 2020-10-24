const resetGameTable = () => {
  return { userCards: [], currentTurnSeatId: -1 }
}

export default {
  responseHandlers: [{
    triggerAction: 'ResetResponse',
    mobxEventName: 'resetGameTable',
    processMethod: resetGameTable,
  }],
}
