import { TableConnector } from '../../connector'

// This request is only when rebuy popup auto open
// For double rebuy finalReBuy = false, doubleReBuy = true, leaveTourney = false
// For rebuy which is auto open finalReBuy = true, doubleReBuy = false, leaveTourney = false
// For cancel rebuy finalReBuy = false, doubleReBuy = false, leaveTourney = true

function processReBuyAutoResponse (this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  const userBalanceDetails = { betChipsInfo: [], gameHandId: null, timestamp: 0 }

  if (session.USER_ID === this.parseInt(source.userId)) {
    const gameState = {
      reBuyMessage: source.message,
      timestamp: null
    }

    if (source.message) {
      this.fireAnimationEvent('table-rebuy-status', gameState)
    }
  }

  if (this.parseBool(source.rebuy)) {

    userBalanceDetails.betChipsInfo = [{
      balance: this.parseFloat(source.balance),
      seatId: this.parseInt(source.tableIndex)
    }]

    userBalanceDetails.gameHandId = this.parseInt(source.playGroupId)
    userBalanceDetails.timestamp = source.timestamp

    this.fireAnimationEvent('table-player-balance', userBalanceDetails)

  }

}

async function autoReBuyUserChips(this: TableConnector, finalReBuy, doubleReBuy, leaveTourney) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RebuyAutoButtonRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      finalRebuy: finalReBuy,
      doubleRebuy: doubleReBuy,
      leaveTourne: leaveTourney,
    },
    [{
      triggerAction: 'RebuyAutoResponse',
      processMethod: processReBuyAutoResponse
    }]
  )
}

export default {
  requestMethod: autoReBuyUserChips,
  responseHandlers: [{
    triggerAction: 'RebuyAutoResponse',
    processMethod: processReBuyAutoResponse
  }]
}
