import { TableConnector } from '../../connector'

function getTopUpDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.addedChips = this.parseInt(source.addedChip)
  result.balance = this.parseInt(source.balance)
  result.seatId = this.parseInt(source.tableIndex)
  result.topUpMessage = this.parseString(source.message)

  return result
}

function processTopUpDetails(this: TableConnector, response: any) {
  const result: any = { }

  result.topUpDetails = getTopUpDetails.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent(`table-top-up-details`, result)
}

function processAutoTopUpDetails(this: TableConnector, response: any) {
  const result: any = { }

  result.topUpDetails = getTopUpDetails.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent(`table-auto-top-up-details`, result)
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

  return response
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    processMethod: processAutoTopUpDetails
  }]
}
