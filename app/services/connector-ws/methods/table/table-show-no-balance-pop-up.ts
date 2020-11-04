import { RegularTableConnector } from '../../connector'

async function showNoBalancePopUp(this: RegularTableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'BurstPopupRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  return response
  // this.emit('showRebuy', response)
}

const getNoBalancePopUpDetails = response => {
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
