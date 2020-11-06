import { TableConnector } from '../../connector'

async function updatePlayerNotes(this: TableConnector, userName, message, color, type, gameType, clickAction) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'PlayerNotesRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      message: message,
      color: color,
      userName: userName,
      type: type,
      action: 'PlayerNotesRequest',
      clickAction: clickAction,
      sessionId: session.SESSION_ID
    }
  )

  return true
}

function getPlayerNotes(this: TableConnector, response) {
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
