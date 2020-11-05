import { TableConnector } from '../../connector'

async function showNoBalancePopUp(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'BurstPopupRequest', {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )
  return response
  // this.emit('showRebuy', response)
}

const getNoBalancePopUpDetails = (response) => {
  return {
    visible: !!response.showPopup,
    time: response.remainingTime,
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
