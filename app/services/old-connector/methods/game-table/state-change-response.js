function stateChangeHandler(data) {
  return {
    seatId: data.tableIndex,
    status: data.status,
  }
}

export default {
  triggerAction: 'userStateChangeResponse',
  responseHandlers: [
    {
      processMethod: stateChangeHandler,
      mobxEventName: 'userStateChangeResponse',
    },
  ],
}
