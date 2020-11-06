import { TableConnector } from '../../connector'

function getTopUpDetails(response) {
  if (!response) return {}

  return {
    addedChips: response.addedChip,
    balance: response.balance,
    topUpMessage: response.message,
    userSeatId: Number(response.tableIndex),
  }
}

function processTopUpDetails(this: TableConnector, response) {
  this.emit('topUpDetails', getTopUpDetails(response))
}

async function topUpUserChips(this: TableConnector, roomId, topUpAmount, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TopupRequest', {
      topupAmount: topUpAmount,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    }, [{
      triggerAction: 'TopupResponse',
      processMethod: processTopUpDetails,
    }]
  )

  return true
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    processMethod: processTopUpDetails,
  }]
}
