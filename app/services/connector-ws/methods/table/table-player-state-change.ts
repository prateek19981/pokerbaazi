function stateChangeHandler(data) {
  return {
    userSeatId: data.tableIndex,
    status: data.status,
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    mobxEventName: 'playerStateChange',
    processMethod: stateChangeHandler,
  }]
}
