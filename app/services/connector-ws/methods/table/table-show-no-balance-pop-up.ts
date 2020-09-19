import { TableConnector } from '../../connector'

async function showNoBalancePopUp(this: TableConnector, roomId, gameType) {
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
  this.emit('showRebuy', response)
}

const getNoBalancePopUpDetails = response => {
  return {
    visible: !!response.showPopup,
    time: response.remainingTime,
  }
}

export default {
  requestMethod: showNoBalancePopUp,
  triggerAction: 'BurstPopupResponse',
  responseHandlers: [
    {
      processMethod: getNoBalancePopUpDetails,
      mobxEventName: 'showRebuy',
    },
  ],
}
