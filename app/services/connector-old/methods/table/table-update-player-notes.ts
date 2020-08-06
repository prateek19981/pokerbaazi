import { TableConnector } from '../../connector'

async function updatePlayerNotes(
  this: TableConnector,
  userName,
  roomId,
  message,
  color,
  type,
  gameType,
  clickAction,
) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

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
      sessionId: session.SESSION_ID,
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

export function playerNotesResponseHandler(response) {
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
    console.error('Error at updatePlayerNotes', err)
    return err
  }
  return res
}

export default {
  requestMethod: updatePlayerNotes,
  triggerAction: 'PlayerNotesResponse',
  responseHandlers: [
    {
      processMethod: playerNotesResponseHandler,
      mobxEventName: 'updatePlayerNotes',
    },
  ],
}
