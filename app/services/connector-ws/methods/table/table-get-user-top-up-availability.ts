import { TableConnector } from '../../connector'

function getTopUpAvailabilityData(this: TableConnector, response) {
  if (!response) return {}

  return {
    balance: this.parseInt(response.balance),
    topUpLoad: response.topupLoad,
    topUpAvailabilityMessage: this.parseString(response.message),
    minBuyIn: this.parseInt(response.minimumBuyIn),
    maxBuyIn: this.parseInt(response.maximumBuyIn),
    topUpMessageStatus: this.parseString(response.header),
  }
}

async function getUserTopUpAvailability(this: TableConnector, index, override) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'TopupLoadRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      tableIndex: index,
      override: override,
      sessionId: session.SESSION_ID,
    }
  )

  // FIXME: Remove below events once integrated with poker-table-view model

  this.emit('topUpAvailability', getTopUpAvailabilityData.call(this, response.classObj))

  // return getTopUpAvailabilityData(response.classObj)
}

export default {
  requestMethod: getUserTopUpAvailability,
  responseHandlers: [{
    triggerAction: 'topUpLoadResponse',
    mobxEventName: 'topUpAvailability',
    processMethod: getTopUpAvailabilityData,
  }]
}
