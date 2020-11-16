import { TableConnector } from '../../connector'

function getPlayerNotes(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  if (source.players) {
    const playersInfo: any = Object.entries(source.players)
    for (const [key, value] of playersInfo) {
      result[key] = {
        color: this.parseString(value.color),
        message: this.parseString(value.message),
        name: this.parseString(value.name)
      }
    }
  }

  return result
}

function processPlayerNotes(this: TableConnector, response: any) {
  const result: any = { }

  result.playerNotes = getPlayerNotes.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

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

  return response
}

export default {
  requestMethod: updatePlayerNotes
}
