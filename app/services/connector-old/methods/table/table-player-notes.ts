import { TableConnector } from '../../connector'

async function tablePlayerNotes(
  this: TableConnector,
  userName,
  roomId,
  message,
  color,
  type,
  gameType,
  clickAction,
) {
  const request = {
    type: 'PlayerNotesRequest',
    classObj: {
      message: message,
      color: color,
      userName: userName,
      type: type,
      action: 'PlayerNotesRequest',
      clickAction: clickAction,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at userPlayedTable: ', err)
    return err
  }
}

export function tablePlayerNotesResponseHandler(response) {
  if (!response) {
    return {
      notes: null,
      isSuccess: null,
    }
  }

  const res: any = {}
  try {
    res.notes = response.message
    res.isSuccess = response.success
  } catch (err) {
    console.error('Error at tablePlayerNotesRequest', err)
    return err
  }
  return res
}

export default {
  requestMethod: tablePlayerNotes,
  triggerAction: 'PlayerNotesResponse',
  responseHandlers: [
    {
      processMethod: tablePlayerNotesResponseHandler,
      mobxEventName: 'playerNotes',
    },
  ],
}
