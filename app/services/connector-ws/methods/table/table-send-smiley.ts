import { TableConnector } from '../../connector'

function getSmileyDetails(response) {
  if (!response) return { smileyId: -1, smileySeatId: -1 }

  return {
    smileyId: Number(response.smilyId),
    smileySeatId: response.tableIndex,
  }
}

function processShowSmiley(this: TableConnector, response) {
  this.emit('showSmiley', getSmileyDetails(response))
}

async function sendSmiley(this: TableConnector, roomId, smileyId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'SmilyRequest', {
      smilyId: smileyId,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    }, [{
      triggerAction: 'SmilyResponse',
      processMethod: processShowSmiley,
    }]
  )

  return true
}

export default {
  requestMethod: sendSmiley,
  responseHandlers: [{
    triggerAction: 'SmilyResponse',
    processMethod: processShowSmiley,
  }]
}
