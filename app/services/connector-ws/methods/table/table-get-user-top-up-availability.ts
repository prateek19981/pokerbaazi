import { TableConnector } from '../../connector'

function processTopUpAvailability(this: TableConnector, response) {
  const data: any = { timestamp: 0 }
  if (response) {
    data.balance = this.parseInt(response.balance)
    data.topUpLoad = response.topupLoad
    data.topUpAvailabilityMessage = this.parseString(response.message)
    data.minBuyIn = this.parseInt(response.minimumBuyIn)
    data.maxBuyIn = this.parseInt(response.maximumBuyIn)
    data.topUpMessageStatus = this.parseString(response.header)
    data.timestamp = this.parseInt(response.timestamp)
  }
  this.emit('topUpAvailability', data)
}

async function getUserTopUpAvailability(this: TableConnector, index, override) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TopupLoadRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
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
