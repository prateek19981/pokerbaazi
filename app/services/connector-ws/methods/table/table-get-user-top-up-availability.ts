import { TableConnector } from '../../connector'

function processTopUpAvailability(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.userStake = this.parseInt(source.balance)
  result.isTopUpAllowed = this.parseBool(source.topupLoad)
  result.topUpAvailabilityMessage = this.parseString(source.message)
  result.gameMinBuyIn = this.parseInt(source.minimumBuyIn)
  result.gameMaxBuyIn = this.parseInt(source.maximumBuyIn)
  result.topUpMessageStatus = this.parseInt(source.header)
  result.timestamp = source.timestamp

  return result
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
}
