import { TableConnector } from '../../connector'

function processBurstPopup(this: TableConnector, response: any) {
  const gameState: any = { }

  gameState.gameShowRebuy = true
  gameState.timestamp = response.classObj.timestamp

  this.fireEvent('table-state-update', gameState)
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
      processMethod: processBurstPopup
    }]
  )
}

export default {
  requestMethod: showNoBalancePopUp,
  responseHandlers: [{
    triggerAction: 'BurstPopupResponse',
    processMethod: processBurstPopup
  }]
}
