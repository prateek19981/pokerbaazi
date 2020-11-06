import { TableConnector } from '../../connector'

function getNoBalancePopUpDetails(this: TableConnector, response) {
  if (response) {
    return {
      visible: !!response.showPopup,
      time: this.parseString(response.remainingTime),
    }
  }

  return {}
}

function processBurstPopup(this: TableConnector, response) {
  this.emit('showRebuy', getNoBalancePopUpDetails.call(this, response))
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
      processMethod: processBurstPopup,
    }]
  )

  // return response
  // this.emit('showRebuy', response)
}

export default {
  requestMethod: showNoBalancePopUp,
  responseHandlers: [{
    triggerAction: 'BurstPopupResponse',
    processMethod: processBurstPopup,
  }]
}
