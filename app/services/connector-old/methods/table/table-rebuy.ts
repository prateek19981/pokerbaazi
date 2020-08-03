import { TableConnector } from '../../connector'

async function tableReBuy(this: TableConnector, roomId, gameType) {
  const request = {
    type: 'RebuyRequest',
    classObj: {
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableReBuy: ', err)
    return err
  }
}

export default {
  requestMethod: tableReBuy,
  triggerAction: 'rebuyResponse',
}
