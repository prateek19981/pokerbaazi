import { TableConnector } from '../../connector'

async function showNoBalancePopUp(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'BurstPopupRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    }
  )

  // return response
  // this.emit('showRebuy', response)
}

function getNoBalancePopUpDetails(this: TableConnector, response) {
  return {
    visible: !!response.showPopup,
    time: this.parseString(response.remainingTime),
  }
}

export default {
  requestMethod: showNoBalancePopUp,
  responseHandlers: [{
    triggerAction: 'BurstPopupResponse',
    mobxEventName: 'showRebuy',
    processMethod: getNoBalancePopUpDetails,
  }]
}
