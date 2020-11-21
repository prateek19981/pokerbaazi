import { TableConnector } from '../../connector'

let topUpResponseReceived = false

function processTopUpDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { topUpMessage: null, timestamp: 0 }

  if (!topUpResponseReceived) {
    result.topUpMessage = 'Topup pending!'
    result.timestamp = response.classObj.timestamp

    this.fireEvent('table-top-up-chips', result)
  }
}

function processAutoTopUpDetails(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  topUpResponseReceived = true

  if (this.parseInt(source.userId) === session.USER_ID) {
    const gameState: any = { }

    gameState.topUpMessage = this.parseString(source.message)
    gameState.isTopUpPending = false
    gameState.isTopUpSuccess = source.topupLoad
    gameState.balance = source.currentTableAmount
    gameState.timestamp = source.timestamp

    this.fireEvent('table-top-up-chips', gameState)
  }
}

async function topUpUserChips(this: TableConnector, topUpAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  topUpResponseReceived = false

  const response: any = await this.emitAsync(
    'TopupRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      topupAmount: topUpAmount,
      sessionId: session.SESSION_ID,
    }
  )

  processTopUpDetails.call(this, response)
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    processMethod: processAutoTopUpDetails
  }]
}
