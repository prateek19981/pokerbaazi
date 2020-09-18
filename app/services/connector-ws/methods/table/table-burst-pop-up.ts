import { TableConnector } from '../../connector'

async function burstPopUp(this: TableConnector, roomId, gameType) {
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
  this.emit('burstPopUpResponse', response)
}

const getRebuyDetails = response => {
  return {
    visible: !!response.showPopup,
    time: response.remainingTime,
  }
}

export default {
  requestMethod: burstPopUp,
  triggerAction: 'burstPopUpResponse',
  responseHandlers: [
    {
      processMethod: getRebuyDetails,
      mobxEventName: 'showRebuy',
    },
  ],
}
