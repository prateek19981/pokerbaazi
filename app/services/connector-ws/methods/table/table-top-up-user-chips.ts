import { TableConnector } from '../../connector'

function getTopUpDetails(this: TableConnector, response) {
  const data: any = {}

  if (response) {
    data.addedChips = this.parseInt(response.addedChip)
    data.balance = this.parseInt(response.balance)
    data.topUpMessage = this.parseString(response.message)
    data.seatId = this.parseInt(response.tableIndex)
  }

  return data
}

function processTopUpDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.topUpDetails = getTopUpDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent(`table-top-up-details`, getTopUpDetails.call(this, response))
}

function processAutoTopUpDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.topUpDetails = getTopUpDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent(`table-auto-top-up-details`, getTopUpDetails.call(this, response))
}

async function topUpUserChips(this: TableConnector, topUpAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TopupRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      topupAmount: topUpAmount,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'TopupResponse',
      processMethod: processTopUpDetails
    }]
  )
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    processMethod: processAutoTopUpDetails
  }]
}
