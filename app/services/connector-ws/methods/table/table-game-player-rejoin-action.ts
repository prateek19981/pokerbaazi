function playerRejoinResponseHandler(data) {
  return { seatId: data.seatId, status: 0 }
}

export default {
  triggerAction: 'backAction',
  responseHandlers: [
    {
      processMethod: playerRejoinResponseHandler,
      mobxEventName: 'playerStateChange',
    },
  ],
}
