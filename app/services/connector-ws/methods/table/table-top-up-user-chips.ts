import { TableConnector } from '../../connector'

async function topUpUserChips(this: TableConnector, roomId, topUpAmount, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'TopupRequest',
    classObj: {
      topupAmount: topUpAmount,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)

  return true
}

function getTopUpDetails(response) {
  if (!response) return {}

  return {
    addedChips: response.addedChip,
    balance: response.balance,
    topUpMessage: response.message,
    seatId: Number(response.tableIndex),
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
