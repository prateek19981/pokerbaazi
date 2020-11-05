import { TableConnector } from '../../connector'

async function sendSmiley(this: TableConnector, roomId, smileyId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'SmilyRequest',
    classObj: {
      smilyId: smileyId,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)

  return true
}

function getSmileyDetails(response) {
  if (!response) return { smileyId: -1, smileySeatId: -1 }

  return {
    smileyId: Number(response.smilyId),
    smileySeatId: response.tableIndex,
  }
}

export default {
  requestMethod: sendSmiley,
  responseHandlers: [{
    triggerAction: 'SmilyResponse',
    mobxEventName: 'showSmiley',
    processMethod: getSmileyDetails,
  }]
}
