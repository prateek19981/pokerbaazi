import { TableConnector } from '../../connector'

function getSmileyDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0, smileyId: -1, smileySeatId: -1 }

  if (response) {
    data.smileyId = this.parseInt(response.smilyId)
    data.smileySeatId = this.parseInt(response.tableIndex)
    data.timestamp = this.parseInt(response.timestamp)
  }
  return data
}

function processShowSmiley(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'
  this.fireEvent(`${eventType}-show-smiley`, getSmileyDetails.call(this, response))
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
      processMethod: processShowSmiley.bind(false)
    }]
  )
}

export default {
  requestMethod: sendSmiley,
  responseHandlers: [{
    triggerAction: 'SmilyResponse',
    processMethod: processShowSmiley.bind(true)
  }]
}
