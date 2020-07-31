function tableStateChangeHandler(data) {
  return {
    seatId: data.tableIndex,
    status: data.status,
  }
}

export default {
  triggerAction: 'userStateChangeResponse',
  responseHandlers: [
    {
      processMethod: tableStateChangeHandler,
      mobxEventName: 'userStateChangeResponse',
    },
  ],
}
