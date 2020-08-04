function refreshCashGameListHandler(data) {
  return data
}

export default {
  triggerAction: 'RoomRefreshResponse',
  responseHandlers: [
    {
      processMethod: refreshCashGameListHandler,
      mobxEventName: 'refreshCashGameList',
    },
  ],
}
