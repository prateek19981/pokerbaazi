async function leaveSeatRequest(sessionId, roomId, seatId) {
  const request = {
    type: 'StandRequest',
    classObj: {
      tableIndex: seatId,
      isButtonTrigger: 1,
      roomId: roomId,
      sessionId: sessionId,
      gameType: 1,
    },
  }
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
}
export function userStandActionResponseHandler(response) {
  if (!response) {
    return [
      {
        seatId: -1,
        isSeatLeft: null,
        caption: null,
      },
    ]
  }

  const res = {}
  try {
    res.seatId = response.tableIndex
    res.isSeatLeft = true
    res.caption = 'Seat Left'
  } catch (e) {
    console.error('Error at userStandActionResponseHandler', e)
  }
  return res
}
export default {
  requestMethod: leaveSeatRequest,
  triggerAction: 'UserStandActionResponse',
  responseHandlers: [
    {
      processMethod: userStandActionResponseHandler,
      mobxEventName: 'leaveSeat',
    },
  ],
}
