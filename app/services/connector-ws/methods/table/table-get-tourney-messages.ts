const getTourneyMessage = data => {
  return {
    tournamentMessageDetails: {
      remainingMinutes: data.remainingMinutes,
      remainingSeconds: data.remainingSeconds,
      playerInGame: data.playerInGame,
      message: data.message,
      windowType: data.windowType,
      modalType: data.messageId,
      hideModal: data.hide,
    },
  }
}

export default {
  triggerAction: 'TournamentMessageResponse',
  responseHandlers: [
    {
      processMethod: getTourneyMessage,
      mobxEventName: 'tourneyMessage',
    },
  ],
}
