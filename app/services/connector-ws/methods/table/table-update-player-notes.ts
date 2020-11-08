import { TableConnector } from '../../connector'

function getPlayerNotes(this: TableConnector, response) {
  const playerNotes: any = {}
  if (response) {

    const playersInfo: any = Object.entries(response.players)
    for (const [key, value] of playersInfo) {
      playerNotes[key] = {
        color: this.parseString(value.color),
        date: this.parseString(value.date),
        message: this.parseString(value.message),
        name: this.parseString(value.name)
      }
    }

    return { playerNotes }
  }

  return { playerNotes }
}

function processPlayerNotes(this: TableConnector, response) {
  this.emit('game-update-player-notes', getPlayerNotes.call(this, response))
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
      processMethod: processPlayerNotes
    }]
  )
}

export default {
  requestMethod: updatePlayerNotes
}
