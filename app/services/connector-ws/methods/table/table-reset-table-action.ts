const resetGameTable = () => {
  return { userCards: [] }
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
