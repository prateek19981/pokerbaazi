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
