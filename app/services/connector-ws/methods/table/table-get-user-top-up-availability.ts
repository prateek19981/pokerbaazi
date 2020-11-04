import { RegularTableConnector } from '../../connector'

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

async function getUserTopUpAvailability(this: RegularTableConnector, roomId, index, override, gameType) {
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

  // TODO: Remove below events once integrated with poker-table-view model

  this.emit('topUpAvailability', getTopUpAvailabilityData(response.classObj))

  return getTopUpAvailabilityData(response.classObj)
}

export default {
  requestMethod: getUserTopUpAvailability,
  responseHandlers: [{
    triggerAction: 'topUpLoadResponse',
    mobxEventName: 'topUpAvailability',
    processMethod: getTopUpAvailabilityData,
  }]
}
