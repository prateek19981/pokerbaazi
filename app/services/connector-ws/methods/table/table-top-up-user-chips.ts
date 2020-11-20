import { TableConnector } from '../../connector'

function processTopUpDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { topUpMessage: null, timestamp: 0 }

  result.topUpMessage = this.parseString(source.message)
  result.timestamp = response.classObj.timestamp

  this.fireEvent('table-top-up-chips', result)
}

function processAutoTopUpDetails(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  if (this.parseInt(source.userId) === session.USER_ID) {
    const gameState = { topUpMessage: null, timestamp: 0 }

    gameState.topUpMessage = this.parseString(source.message)
    gameState.timestamp = response.classObj.timestamp

    this.fireEvent('table-top-up-chips', gameState)
  }
}

async function topUpUserChips(this: TableConnector, topUpAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TopupRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      topupAmount: topUpAmount,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'TopupResponse',
      processMethod: processTopUpDetails
    }]
  )

  return response
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    processMethod: processAutoTopUpDetails
  }]
}
