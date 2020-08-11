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
    return {
      addedChip: -1,
      currentTableAmount: -1,
      message: null,
    }
  }

  const res: any = {}
  res.addedChip = response.addedChip
  res.currentTableAmount = response.currentTableAmount
  res.message = response.message
  return res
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
