const resetGameTable = () => {
  return { userCards: [], currentTurnSeatId: -1 }
}

export default {
  triggerAction: 'ResetResponse',
  responseHandlers: [
    {
      processMethod: resetGameTable,
      mobxEventName: 'resetGameTable',
    },
  ],
}
