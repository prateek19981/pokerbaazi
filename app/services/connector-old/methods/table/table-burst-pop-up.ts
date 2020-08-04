import { TableConnector } from '../../connector'

async function burstPopUp(this: TableConnector, roomId, gameType) {
  const request = {
    type: 'BurstPopupRequest',
    classObj: {
      roomId: roomId,
      sessionId: this.lobbyConnector._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('burstPopUpResponse', response)
  } catch (err) {
    console.error('Error at burstPopUp: ', err)
    return err
  }
}

export default {
  requestMethod: burstPopUp,
  triggerAction: 'burstPopUpResponse',
}
