import { TableConnector } from '../../connector'

function getNoBalancePopUpDetails(this: TableConnector, response) {
  if (response) {
    return {
      visible: this.parseBool(response.showPopup),
      time: this.parseString(response.remainingTime)
    }
  }

  return {}
}

function processBurstPopup(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-show-rebuy`, getNoBalancePopUpDetails.call(this, response))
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
