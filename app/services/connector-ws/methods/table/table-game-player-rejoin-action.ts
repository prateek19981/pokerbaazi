function getPlayerState(data) {
  return { seatId: Number(data.tableIndex), status: 1 }
}

export default {
  triggerAction: 'UserSeatActionResponse:backAction',
  responseHandlers: [
    {
      processMethod: getPlayerState,
      mobxEventName: 'playerStateChange',
    },
  ],
}
