async function tableLeaveSeatRequest(roomId, seatId) {
  const request = {
    type: 'StandRequest',
    classObj: {
      tableIndex: seatId,
      isButtonTrigger: 1,
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
}

export function tableUserStandActionResponseHandler(response) {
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
  requestMethod: tableLeaveSeatRequest,
  triggerAction: 'UserStandActionResponse',
  responseHandlers: [
    {
      processMethod: tableUserStandActionResponseHandler,
      mobxEventName: 'leaveSeat',
    },
  ],
}
