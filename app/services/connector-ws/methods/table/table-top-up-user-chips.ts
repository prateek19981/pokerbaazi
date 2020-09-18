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

  await this._socket.emitAsync('request', request)
}

function getTopUpAvailability(response) {
  if (!response) return {}

  return {
    addedChips: response.addedChip,
    balance: response.currentTableAmount,
    topUpMessage: response.message,
    seatId: Number(response.tableIndex),
  }
}

export default {
  requestMethod: topUpUserChips,
  triggerAction: 'TopupResponse',
  responseHandlers: [
    {
      processMethod: getTopUpAvailability,
      mobxEventName: 'topUpDetails',
    },
  ],
}
