import { TableConnector } from '../../connector'

function getNoBalancePopUpDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.visible = this.parseBool(response.showPopup)
    data.time = this.parseString(response.remainingTime)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processBurstPopup(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'
  this.fireEvent(`${eventType}-show-rebuy`, getNoBalancePopUpDetails.call(this, response))
}

async function showNoBalancePopUp(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'BurstPopupRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'BurstPopupResponse',
      processMethod: processBurstPopup.bind(false)
    }]
  )
}

export default {
  requestMethod: showNoBalancePopUp,
  responseHandlers: [{
    triggerAction: 'BurstPopupResponse',
    processMethod: processBurstPopup.bind(true)
  }]
}
