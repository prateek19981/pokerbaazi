import { TableConnector } from '../../connector'

function processTopUpAvailability(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.balance = this.parseInt(source.balance)
  result.topUpLoad = this.parseBool(response.topupLoad)
  result.topUpAvailabilityMessage = this.parseString(response.message)
  result.minBuyIn = this.parseInt(response.minimumBuyIn)
  result.maxBuyIn = this.parseInt(response.maximumBuyIn)
  result.topUpMessageStatus = this.parseString(response.header)
  result.timestamp = this.parseInt(response.timestamp)

  // this.fireEvent('table-top-up-availability', result)
}

function processAutoTopUpAvailability(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.userStake = this.parseInt(source.balance)
  result.topUpLoad = this.parseBool(source.topupLoad)
  result.topUpAvailabilityMessage = this.parseString(source.message)
  result.gameMinBuyIn = this.parseInt(source.minimumBuyIn)
  result.gameMaxBuyIn = this.parseInt(source.maximumBuyIn)
  result.topUpMessageStatus = this.parseString(source.header)
  result.timestamp = source.timestamp

  // this.fireEvent('table-auto-top-up-availability', result)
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
    }, [{
      triggerAction: 'TopUpLoadResponse',
      processMethod: processTopUpAvailability
    }]
  )

  return response
}

export default {
  requestMethod: getUserTopUpAvailability,
  responseHandlers: [{
    triggerAction: 'TopUpLoadResponse',
    processMethod: processAutoTopUpAvailability
  }]
}
