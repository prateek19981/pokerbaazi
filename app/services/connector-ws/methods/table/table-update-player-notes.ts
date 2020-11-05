import { RESPONSE_TIMEOUT, TableConnector } from '../../connector'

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

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handlePlayerNotesDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('updatePlayerNotes', handlePlayerNotesDetails)

      reject(new Error('Player notes details not received!'))
    }, RESPONSE_TIMEOUT)

    this.once('updatePlayerNotes', handlePlayerNotesDetails)
  })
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
