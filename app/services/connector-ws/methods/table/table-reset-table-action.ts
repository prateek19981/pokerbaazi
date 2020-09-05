const resetHandler = () => {
  return { userCards: [] }
}

export default {
  triggerAction: 'ResetResponse',
  responseHandlers: [
    {
      processMethod: resetHandler,
      mobxEventName: 'resetGameTable',
    },
  ],
}
