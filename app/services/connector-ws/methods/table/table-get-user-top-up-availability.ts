import { TableConnector } from '../../connector'

function processTopUpAvailability(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.userStake = this.parseFloat(source.balance)
  result.isTopUpAllowed = this.parseBool(source.topupLoad)
  result.topUpAvailabilityMessage = result.isTopUpAllowed ? '' : this.parseString(source.message)
  result.gameMinBuyIn = this.parseFloat(source.minimumBuyIn)
  result.gameMaxBuyIn = this.parseFloat(source.maximumBuyIn)
  result.topUpMessageStatus = this.parseInt(source.header)
  result.timestamp = source.timestamp

  return result
}

function processAutoTopUpAvailability(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.userStake = this.parseFloat(source.balance)
  result.isTopUpAllowed = this.parseBool(source.topupLoad)
  result.topUpAvailabilityMessage = result.isTopUpAllowed ? '' : this.parseString(source.message)
  result.gameMinBuyIn = this.parseInt(source.minimumBuyIn)
  result.gameMaxBuyIn = this.parseInt(source.maximumBuyIn)
  result.topUpMessageStatus = this.parseInt(source.header)
  result.timestamp = source.timestamp

  // this.fireDataEvent('table-top-up', )
}

async function getUserTopUpAvailability(this: TableConnector, seatId, override) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TopupLoadRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      tableIndex: seatId,
      override: override,
      sessionId: session.SESSION_ID,
    }
  )

  return processTopUpAvailability.call(this, response)
}

export default {
  requestMethod: getUserTopUpAvailability,

  responseHandlers: [{
    triggerAction: 'TopUpLoadResponse',
    processMethod: processTopUpAvailability
  }]
}
