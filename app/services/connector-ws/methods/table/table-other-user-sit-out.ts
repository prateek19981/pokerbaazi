function getSitOutDetails(data) {
  return { seatId: data.tableIndex, status: 3 }
}

function setSitOutState() {
  return {
    isPlaying: false
  }
}

export default {
  triggerAction: 'UserSeatActionResponse:sitaction',
  responseHandlers: [
    {
      processMethod: getSitOutDetails,
      mobxEventName: 'playerStateChange',
    }, {
      processMethod: setSitOutState,
      mobxEventName: 'sitOutAction',
    },
  ],
}
