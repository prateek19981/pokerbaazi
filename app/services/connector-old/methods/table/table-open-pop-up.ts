import { TableConnector } from '../../connector'

async function tableOpenPopUp(this: TableConnector, roomId, gameType) {
  const request = {
    type: 'BurstPopupRequest',
    classObj: {
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('openPopUpResponse', JSON.parse(response))
  } catch (err) {
    console.error('Error at tableOpenPopUp: ', err)
    return err
  }
}

export default {
  requestMethod: tableOpenPopUp,
  triggerAction: 'burstPopUpResponse',
}
