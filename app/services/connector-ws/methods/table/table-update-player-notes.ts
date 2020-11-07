import { TableConnector } from '../../connector'

function getPlayerNotes(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.playerNotes = response.players
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processPlayerNotes(this: TableConnector, response) {
  this.emit('updatePlayerNotes', getPlayerNotes.call(this, response))
}

async function updatePlayerNotes(this: TableConnector, userName, message, color, type, gameType, clickAction) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'PlayerNotesRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      message: message,
      color: color,
      userName: userName,
      type: type,
      action: 'PlayerNotesRequest',
      clickAction: clickAction,
      sessionId: session.SESSION_ID
    }, [{
      triggerAction: 'PlayerNotesResponse',
      processMethod: processPlayerNotes,
    }]
  )
}

export default {
  requestMethod: updatePlayerNotes,
  responseHandlers: [{
    triggerAction: 'PlayerNotesResponse',
    processMethod: processPlayerNotes,
  }]
}
