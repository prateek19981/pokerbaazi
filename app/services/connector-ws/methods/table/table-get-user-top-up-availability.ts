import { TableConnector } from '../../connector'

function processTopUpAvailability(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.userStake = this.parseFloat(source.pendingUserBalance)
  result.isTopUpAllowed = this.parseBool(source.topupLoad)
  result.topUpAvailabilityMessage = result.isTopUpAllowed ? '' : this.parseString(source.message)
  result.gameMinBuyIn = this.parseFloat(source.minimumBuyIn)
  result.gameMaxBuyIn = this.parseFloat(source.maximumBuyIn)
  result.override = this.parseBool(source.override)
  result.errorCode = this.parseInt(source.header)
  result.timestamp = null
  result.success = true

  return result
}

async function getUserTopUpAvailability(this: TableConnector, seatId, override) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'TopupLoadRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        tableIndex: seatId,
        override: override,
        sessionId: session.SESSION_ID,
      },
    )
    return processTopUpAvailability.call(this, response)
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: getUserTopUpAvailability,
}
