import { TableConnector } from '../../connector'

function processTopUpAvailability(this: TableConnector, response) {
  const data = !response ? {} : {
    balance: this.parseInt(response.balance),
    topUpLoad: response.topupLoad,
    topUpAvailabilityMessage: this.parseString(response.message),
    minBuyIn: this.parseInt(response.minimumBuyIn),
    maxBuyIn: this.parseInt(response.maximumBuyIn),
    topUpMessageStatus: this.parseString(response.header),
  }
  this.emit('topUpAvailability', data)
}

async function getUserTopUpAvailability(this: TableConnector, index, override) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TopupLoadRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      tableIndex: index,
      override: override,
      sessionId: session.SESSION_ID,
    }
  )

  processTopUpAvailability.call(this, response.classObj)
}

export default {
  requestMethod: getUserTopUpAvailability,
  responseHandlers: [{
    triggerAction: 'topUpLoadResponse',
    processMethod: processTopUpAvailability,
  }]
}
