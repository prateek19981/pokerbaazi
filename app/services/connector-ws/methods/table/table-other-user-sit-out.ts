function sitOutAutoResponseHandler(data) {
  return { seatId: data.seatId, status: 1 }
}

export default {
  triggerAction: 'sitaction',
  responseHandlers: [
    {
      processMethod: sitOutAutoResponseHandler,
      mobxEventName: 'playerStateChange',
    },
  ],
}
