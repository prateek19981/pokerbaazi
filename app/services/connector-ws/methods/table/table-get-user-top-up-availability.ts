import { TableConnector } from '../../connector'

const getTopUpAvailabilityData = response => {
  if (!response) return {}

  return {
    balance: response.balance,
    topUpLoad: response.topupLoad,
    topUpAvailabilityMessage: response.message,
    minBuyIn: response.minimumBuyIn,
    maxBuyIn: response.maximumBuyIn,
    topUpMessageStatus: response.header,
  }
}

async function getUserTopUpAvailability(this: TableConnector, roomId, index, override, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'TopupLoadRequest',
    classObj: {
      tableIndex: index,
      override: override,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  this.emit('topUpAvailability', getTopUpAvailabilityData(response.classObj))
}

export default {
  requestMethod: getUserTopUpAvailability,
  triggerAction: 'topUpLoadResponse',
  responseHandlers: [
    {
      processMethod: getTopUpAvailabilityData,
      mobxEventName: 'topUpAvailability',
    },
  ],
}
