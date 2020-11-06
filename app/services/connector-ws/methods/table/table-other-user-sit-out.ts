function getSitOutDetails(data) {
  return { userSeatId: data.tableIndex, status: 3 }
}

function setSitOutState() {
  return { isPlaying: false }
}

function getPostBlindStatus(data) {
  let status
  if (!data.autoPostBB) status = 0
  else if (data.autoPostBB && !data.autoPostBBButtonClicked) status = 1
  else status = 2

  return { postBlindStatus: status, userSeatId: +data.tableIndex }
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:sitaction',
    mobxEventName: 'playerStateChange',
    processMethod: getSitOutDetails,
  }, {
    triggerAction: 'UserSeatActionResponse:sitaction',
    mobxEventName: 'sitOutAction',
    processMethod: setSitOutState,
  },
  {
    triggerAction: 'UserSeatActionResponse:sitaction',
    mobxEventName: 'postBlindStatus',
    processMethod: getPostBlindStatus,
  }]
}
