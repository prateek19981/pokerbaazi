import { TableConnector } from '../../connector'

async function updatePlayerNotes(this: TableConnector, userName, roomId, message, color, type, gameType, clickAction) {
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

  await this._socket.emitAsync('request', request)
}

export function getPlayerNotes(response) {
  if (!response) return {}

  return {
    playerNotes: response.players,
  }
}

export default {
  requestMethod: updatePlayerNotes,
  triggerAction: 'PlayerNotesResponse',
  responseHandlers: [
    {
      processMethod: getPlayerNotes,
      mobxEventName: 'updatePlayerNotes',
    },
  ],
}
