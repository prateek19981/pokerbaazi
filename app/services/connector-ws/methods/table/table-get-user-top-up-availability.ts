import { TableConnector } from '../../connector'

function processTopUpAvailability(this: TableConnector, response) {
  const data = !response ? {} : {
    balance: response.balance,
    topUpLoad: response.topupLoad,
    topUpAvailabilityMessage: response.message,
    minBuyIn: response.minimumBuyIn,
    maxBuyIn: response.maximumBuyIn,
    topUpMessageStatus: response.header,
  }
  this.emit('topUpAvailability', data)
}

async function getUserTopUpAvailability(this: TableConnector, roomId, index, override, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TopupLoadRequest', {
      tableIndex: index,
      override: override,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  // FIXME: Remove below events once integrated with poker-table-view model

  // this.emit('topUpAvailability', getTopUpAvailabilityData(response.classObj))

  return processTopUpAvailability.call(this, response.classObj)
}

export default {
  requestMethod: getUserTopUpAvailability,
  responseHandlers: [{
    triggerAction: 'topUpLoadResponse',
    processMethod: processTopUpAvailability,
  }]
}
