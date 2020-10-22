function getPlayerState(data) {
  return { seatId: Number(data.tableIndex), status: 1 }
}

function getPostBlindStatus(data) {
  let status
  if (!data.autoPostBB) status = 0
  else if (data.autoPostBB && !data.autoPostBBButtonClicked) status = 1
  else status = 2

  return { postBlindStatus: status, seatId: +data.tableIndex }
}

export default {
  triggerAction: 'UserSeatActionResponse:backAction',
  responseHandlers: [
    {
      processMethod: getPlayerState,
      mobxEventName: 'playerStateChange',
    },
    {
      processMethod: getPostBlindStatus,
      mobxEventName: 'postBlindStatus',
    },
  ],
}
