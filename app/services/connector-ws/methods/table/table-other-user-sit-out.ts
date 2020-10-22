function getSitOutDetails(data) {
  return { seatId: data.tableIndex, status: 3 }
}

function setSitOutState() {
  return {
    isPlaying: false
  }
}

function getPostBlindStatus(data) {
  let status
  if (!data.autoPostBB) status = 0
  else if (data.autoPostBB && !data.autoPostBBButtonClicked) status = 1
  else status = 2

  return { postBlindStatus: status, seatId: +data.tableIndex }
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
    {
      processMethod: getPostBlindStatus,
      mobxEventName: 'postBlindStatus',
    },
  ],
}
