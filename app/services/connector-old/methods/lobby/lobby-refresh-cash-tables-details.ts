function refreshTableInfoHandler(data) {
  return data
}

export default {
  triggerAction: 'RoomRefreshResponse',
  responseHandlers: [
    {
      processMethod: refreshTableInfoHandler,
      mobxEventName: 'refreshTableInfoResponse',
    },
  ],
}
