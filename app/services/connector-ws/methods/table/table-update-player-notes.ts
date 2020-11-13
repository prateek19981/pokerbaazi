import { TableConnector } from '../../connector'

function getPlayerNotes(this: TableConnector, response) {
  const data: any = {}
  if (response && response.classObj) {
    const playersInfo: any = Object.entries(response.classObj.players)
    for (const [key, value] of playersInfo) {
      data[key] = {
        color: this.parseString(value.color),
        date: this.parseString(value.date),
        message: this.parseString(value.message),
        name: this.parseString(value.name)
      }
    }
  }

  return data
}

function processPlayerNotes(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.playerNotes = getPlayerNotes.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-update-player-notes', getPlayerNotes.call(this, response))
}

async function updatePlayerNotes(this: TableConnector, userName, message, color, type, clickAction) {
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
