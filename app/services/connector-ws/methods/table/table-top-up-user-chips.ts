import { TableConnector } from '../../connector'

function getTopUpDetails(this: TableConnector, response) {
  if (response) {
    return {
      addedChips: this.parseInt(response.addedChip),
      balance: this.parseInt(response.balance),
      topUpMessage: this.parseString(response.message),
      seatId: this.parseInt(response.tableIndex)
    }
  }

  return {}
}

function processTopUpDetails(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-top-up-details`, getTopUpDetails.call(this, response))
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
      processMethod: processTopUpDetails.bind(false)
    }]
  )
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    processMethod: processTopUpDetails.bind(true)
  }]
}
