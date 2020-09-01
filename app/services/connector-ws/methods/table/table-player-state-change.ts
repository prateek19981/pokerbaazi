function stateChangeHandler(data) {
  return {
    seatId: data.tableIndex,
    status: 3,
  }
}

export default {
  triggerAction: 'userStateChangeResponse',
  responseHandlers: [
    {
      processMethod: stateChangeHandler,
      mobxEventName: 'playerStateChange',
    },
  ],
}
