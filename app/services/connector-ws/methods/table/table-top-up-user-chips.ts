import { TableConnector } from '../../connector'

async function topUpUserChips(this: TableConnector, topUpAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'TopupRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      topupAmount: topUpAmount,
      sessionId: session.SESSION_ID,
    }
  )

  return true
}

function getTopUpDetails(this: TableConnector, response) {
  if (!response) return {}

  return {
    addedChips: this.parseInt(response.addedChip),
    balance: this.parseInt(response.balance),
    topUpMessage: this.parseString(response.message),
    seatId: this.parseInt(response.tableIndex),
  }
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    mobxEventName: 'topUpDetails',
    processMethod: getTopUpDetails,
  }]
}
