function playerRejoinResponseHandler(data) {
  return { seatId: data.seatId }
}

export default {
  triggerAction: 'backAction',
  responseHandlers: [
    {
      processMethod: playerRejoinResponseHandler,
      mobxEventName: 'playerRejoinAction',
    },
  ],
}
