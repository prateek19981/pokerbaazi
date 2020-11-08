import { TableConnector } from '../../connector'

function processTopUpAvailability(this: TableConnector, response) {
  let data = {}

  if (response) {
    data = {
      topUpLoad: this.parseBool(response.topupLoad),
      balance: this.parseInt(response.balance),
      minBuyIn: this.parseInt(response.minimumBuyIn),
      maxBuyIn: this.parseInt(response.maximumBuyIn),
      topUpAvailabilityMessage: this.parseString(response.message),
      topUpMessageStatus: this.parseString(response.header)
    }
  }

  this.emit('game-top-up-availability', data)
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
  requestMethod: getUserTopUpAvailability
}
