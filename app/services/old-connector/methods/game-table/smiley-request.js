async function smileyRequest(session, roomId, smileyId) {
  const request = {
    type: 'SmilyRequest',
    classObj: {
      smilyId: smileyId,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      console.log('Error at smileyRequest', err)
      return err
    }
  })
}

function smileyResponseHandler(response) {
  if (!response) {
    return {
      smileyId: -1,
      seatId: -1,
    }
  }

  const res = {}
  try {
    res.smileyId = Number(response.smilyId)
    res.smileySeatId = response.tableIndex
  } catch (e) {
    console.error('Error at smileyResponseHandler', e)
  }
  return res
}
export default {
  requestMethod: smileyRequest,
  triggerAction: 'SmilyResponse',
  responseHandlers: [
    {
      processMethod: smileyResponseHandler,
      mobxEventName: 'smiley',
    },
  ],
}
