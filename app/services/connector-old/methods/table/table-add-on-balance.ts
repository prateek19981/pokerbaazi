import { TableConnector } from '../../connector'

async function tableAddOn(this: TableConnector, roomId, gameType) {
  const request = {
    type: 'AddonRequest',
    classObj: {
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableAddOn: ', err)
    return err
  }
}

export default {
  requestMethod: tableAddOn,
  triggerAction: 'addOnResponse',
}
