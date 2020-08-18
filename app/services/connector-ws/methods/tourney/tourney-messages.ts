const tourneyMessageHandler = data => {
  return {
    tournamentMessageDetails: {
      remainingMinutes: data.remainingMinutes,
      remainingSeconds: data.remainingSeconds,
      playerInGame: data.playerInGame,
      message: data.message,
      modalType: data.windowType,
    },
  }
}

export default {
  triggerAction: 'TournamentMessageResponse',
  responseHandlers: [
    {
      processMethod: tourneyMessageHandler,
      mobxEventName: 'tourneyMessage',
    },
  ],
}
