// TODO: Remove following when done:
// @ts-nocheck

async function tablePlayerNotesRequest(session, userName, roomId, message, color, type) {
  const request = {
    type: 'PlayerNotesRequest',
    classObj: {
      message: message,
      color: color,
      userName: userName,
      type: type,
      action: 'PlayerNotesRequest',
      clickAction: 'ADD_PLAYER',
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error at playerNotesRequest:', err)
      return err
    }
  })
}

export function tablePlayerNotesResponseHandler(response) {
  if (!response) {
    return {
      notes: null,
      isSuccess: null,
    }
  }

  const res = {}
  try {
    res.notes = response.message
    res.isSuccess = response.success
  } catch (e) {
    console.error('Error at playerNotesResponseHandler', e)
  }
  return res
}

export default {
  requestMethod: tablePlayerNotesRequest,
  triggerAction: 'PlayerNotesResponse',
  responseHandlers: [
    {
      processMethod: tablePlayerNotesResponseHandler,
      mobxEventName: 'playerNotes',
    },
  ],
}
