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

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at topUpUserChips: ', err)
    return err
  }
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
