function stateChangeHandler(data) {
  return {
    seatId: data.tableIndex,
    status: data.status,
  }
}

export default {
  triggerAction: 'StateChangeResponse',
  responseHandlers: [
    {
      processMethod: stateChangeHandler,
      mobxEventName: 'playerStateChange',
    },
  ],
}
