import { TableConnector } from '../../connector'

function processBurstPopup(this: TableConnector, response: any) {
  const result: any = { }

  result.gameshowRebuy = true
  result.timestamp = response.classObj.timestamp

  this.fireEvent('table-game-state', result)
}

function processAutoBurstPopup(this: TableConnector, response: any) {
  const result: any = { }

  result.gameshowRebuy = true
  result.timestamp = response.classObj.timestamp

  this.fireEvent('table-auto-game-state', result)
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
    processMethod: processAutoBurstPopup
  }]
}
