import { TableConnector } from '../../connector'

function getSmileyDetails(this: TableConnector, response) {
  if (response) {
    return {
      smileyId: this.parseInt(response.smilyId),
      smileySeatId: this.parseInt(response.tableIndex),
    }
  }

  return { smileyId: -1, smileySeatId: -1 }
}

function processShowSmiley(this: TableConnector, response) {
  this.emit('showSmiley', getSmileyDetails.call(this, response))
}

async function sendSmiley(this: TableConnector, smileyId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'SmilyRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      smilyId: smileyId,
      sessionId: session.SESSION_ID,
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
