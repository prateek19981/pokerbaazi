import { TableConnector } from '../../connector'

function getTopUpDetails(this: TableConnector, response) {
  if (!response) return {}

  return {
    addedChips: this.parseInt(response.addedChip),
    balance: this.parseInt(response.balance),
    topUpMessage: this.parseString(response.message),
    userSeatId: this.parseInt(response.tableIndex),
  }
}

function processTopUpDetails(this: TableConnector, response) {
  this.emit('topUpDetails', getTopUpDetails.call(this, response))
}

async function topUpUserChips(this: TableConnector, topUpAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TopupRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      topupAmount: topUpAmount,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'TopupResponse',
      processMethod: processTopUpDetails,
    }]
  )

  return true
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    processMethod: processTopUpDetails,
  }]
}
