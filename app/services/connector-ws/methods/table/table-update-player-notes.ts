import { TableConnector } from '../../connector'

async function updatePlayerNotes(this: TableConnector, userName, roomId, message, color, type, gameType, clickAction) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'PlayerNotesRequest', {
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
  )

  return true
}

export function getPlayerNotes(response) {
  if (!response) return {}

  return { playerNotes: response.players }
}

export default {
  requestMethod: updatePlayerNotes,
  responseHandlers: [{
    triggerAction: 'PlayerNotesResponse',
    mobxEventName: 'updatePlayerNotes',
    processMethod: getPlayerNotes,
  }]
}
