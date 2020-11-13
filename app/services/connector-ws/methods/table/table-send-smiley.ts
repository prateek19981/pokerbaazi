import { TableConnector } from '../../connector'

function getSmileyDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { smileyId: -1, smileySeatId: -1 }

  result.smileyId = this.parseInt(source.smilyId)
  result.smileySeatId = this.parseInt(source.tableIndex)

  return result
}

function processShowSmiley(this: TableConnector, response, isAutoResponse) {
  const result: any = { }

  result.smileyDetails = getSmileyDetails.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-show-smiley', result)

  // this.fireEvent(`${eventType}-show-smiley`, getSmileyDetails.call(this, response))
}

function processAutoShowSmiley(this: TableConnector, response, isAutoResponse) {
  const result: any = { }

  result.smileyDetails = getSmileyDetails.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-show-smiley', result)

  // this.fireEvent(`${eventType}-show-smiley`, getSmileyDetails.call(this, response))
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
      processMethod: processShowSmiley
    }]
  )
}

export default {
  requestMethod: sendSmiley,
  responseHandlers: [{
    triggerAction: 'SmilyResponse',
    processMethod: processAutoShowSmiley
  }]
}
