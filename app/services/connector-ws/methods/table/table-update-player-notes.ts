import { TableConnector } from '../../connector'

function getUserNotesInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  if (source.players) {
    const userInfo: any = Object.values(source.players)
    for (const user of userInfo) {
      result.push({
        username: this.parseString(user.name),
        notes: this.parseString(user.message),
        color: this.parseString(user.color)
      })
    }
  }

  return result
}

function processPlayerNotes(this: TableConnector, response: any) {
  const result = { userNotes: [], timestamp: 0 }

  const userNotes = getUserNotesInfo.call(this, response)

  result.userNotes = userNotes
  result.timestamp = response.classObj.timestamp

  return result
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
