import { TableConnector } from '../../connector'

export function getPlayerNotes(response) {
  if (!response) return {}

  return { playerNotes: response.players }
}

function processPlayerNotes(this: TableConnector, response) {
  this.emit('updatePlayerNotes', getPlayerNotes(response))
}

async function updatePlayerNotes(this: TableConnector, userName, roomId, message, color, type, gameType, clickAction) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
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
    }, [{
      triggerAction: 'PlayerNotesResponse',
      processMethod: processPlayerNotes,
    }]
  )

  return true
}

export default {
  requestMethod: updatePlayerNotes,
  responseHandlers: [{
    triggerAction: 'PlayerNotesResponse',
    processMethod: processPlayerNotes,
  }]
}
