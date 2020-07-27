function sitOutResponseHandler(data) {
  return { seatId: data.seatId }
}

export default {
  triggerAction: 'sitaction',
  responseHandlers: [
    {
      processMethod: sitOutResponseHandler,
      mobxEventName: 'sitOut',
    },
  ],
}
