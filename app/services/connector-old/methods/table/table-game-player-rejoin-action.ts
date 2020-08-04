function playerRejoinResponseHandler(data) {
  return { seatId: data.seatId }
}

export default {
  triggerAction: 'backaction',
  responseHandlers: [
    {
      processMethod: playerRejoinResponseHandler,
      mobxEventName: 'playerRejoinAction',
    },
  ],
}
