function getPlayerState(data) {
  return { seatId: data.seatId, status: 1 }
}

export default {
  triggerAction: 'backAction',
  responseHandlers: [
    {
      processMethod: getPlayerState,
      mobxEventName: 'playerStateChange',
    },
  ],
}
