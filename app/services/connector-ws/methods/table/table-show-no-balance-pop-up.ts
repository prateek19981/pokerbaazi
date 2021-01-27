import { TableConnector } from '../../connector'

function processBurstPopup(this: TableConnector, response: any) {
  const gameState: any = { }

  gameState.gameTableMessagesDetails = {
    id: 299,
    message: 'You need to add more chips to the table in order to continue.'
  }

  // gameState.showTableNoBalanceMessage = true
  gameState.timestamp = null

  // this.fireDataEvent('table-show-no-balance-popup', gameState)

  // Show/Hide rejoin
  this.fireAnimationEvent('table-common-message-show', gameState)
}

async function showNoBalancePopUp(this: TableConnector, seatId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'BurstPopupRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    }
  )

  processBurstPopup.call(this, response)
}

export default {
  requestMethod: showNoBalancePopUp,
  responseHandlers: [{
    triggerAction: 'BurstPopupResponse',
    processMethod: processBurstPopup
  }]
}
