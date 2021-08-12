import { TableConnector } from '../../connector'

function processPlayerNotes(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { userNotes: [], timestamp: 0, userId: null }
  const notes = {}

  if (source.players) {
    const players: any = Object.values(source.players)
    for (const player of players) {
      result.userNotes.push({
        userId: this.parseInt(player.userId),
        color: this.decodeBase64(this.parseString(player.color)),
        message: this.decodeBase64(this.parseString(player.message))
      })
      notes[this.parseInt(player.userId)] = {
        userId: this.parseInt(player.userId),
        color: this.decodeBase64(this.parseString(player.color)),
        message: this.decodeBase64(this.parseString(player.message))
      }
    }

    result.userId = source.opponentUserId
    result.timestamp = response.timestamp
    this.fireDataEvent('table-update-user-notes', notes)
    this.fireDataEvent('table-user-update-player-notes', result)
    this.fireAnimationEvent('table-user-update-player-notes', result)
  }

  return result
}

async function updatePlayerNotes(this: TableConnector, opponentUserId, message, color) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const params: any = {
    roomId: this.roomId,
    opponentUserId: opponentUserId,
    type: 'add',
    sessionId: session.SESSION_ID,
  }

  if (message || message === '') {
    params.message = this.encodeBase64(message)
  }
  if (color || color === '') {
    params.color = this.encodeBase64(color)
  }
  try {
    const response: any = await this.emitAsync('PlayerNotesRequest', params)
    const result = processPlayerNotes.call(this, response)

    return { success: true }
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: updatePlayerNotes,
  responseHandlers: [{
    triggerAction: 'PlayerNotesResponse',
    processMethod: processPlayerNotes
  }]
}
