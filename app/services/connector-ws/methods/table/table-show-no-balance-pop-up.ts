import { TableConnector } from '../../connector'

const getNoBalancePopUpDetails = (response) => {
  return {
    visible: !!response.showPopup,
    time: response.remainingTime,
  }
}

function processBurstPopup(this: TableConnector, response) {
  this.emit('showRebuy', getNoBalancePopUpDetails(response))
}

async function showNoBalancePopUp(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'BurstPopupRequest', {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    }, [{
      triggerAction: 'BurstPopupResponse',
      processMethod: processBurstPopup,
    }]
  )
  return response
  // this.emit('showRebuy', response)
}

export default {
  requestMethod: showNoBalancePopUp,
  responseHandlers: [{
    triggerAction: 'BurstPopupResponse',
    processMethod: processBurstPopup,
  }]
}
