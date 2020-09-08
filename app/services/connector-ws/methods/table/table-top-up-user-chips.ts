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

function topUpAvailabilityResponseHandler(response) {
  if (!response) {
    return {}
  }

  return {
    addedChips: response.addedChip,
    currentTableAmount: response.currentTableAmount,
    topUpMessage: response.message,
  }
}

export default {
  requestMethod: topUpUserChips,
  triggerAction: 'TopupResponse',
  responseHandlers: [
    {
      processMethod: topUpAvailabilityResponseHandler,
      mobxEventName: 'topUpDetails',
    },
  ],
}
