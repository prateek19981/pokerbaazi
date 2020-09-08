function sitOutAutoResponseHandler(data) {
  return { seatId: data.tableIndex, status: 3 }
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
