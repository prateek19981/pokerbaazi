function stateChangeHandler(data) {
  return {
    seatId: data.tableIndex,
    status: data.status,
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    mobxEventName: 'playerStateChange',
    processMethod: stateChangeHandler,
  }],
}
