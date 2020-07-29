function sitOutResponseHandler(data) {
  return { seatId: data.seatId }
}

export default {
  triggerAction: 'backaction',
  responseHandlers: [
    {
      processMethod: sitOutResponseHandler,
      mobxEventName: 'backaction',
    },
  ],
}
