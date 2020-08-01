async function tableSmileyRequest(session, roomId, smileyId) {
  const request = {
    type: 'SmilyRequest',
    classObj: {
      smilyId: smileyId,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.log('Error at smileyRequest', err)
      return err
    }
  })
}

function tableSmileyResponseHandler(response) {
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
  requestMethod: tableSmileyRequest,
  triggerAction: 'SmilyResponse',
  responseHandlers: [
    {
      processMethod: tableSmileyResponseHandler,
      mobxEventName: 'smiley',
    },
  ],
}
