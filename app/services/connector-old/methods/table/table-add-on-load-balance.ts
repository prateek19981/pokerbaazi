import { TableConnector } from '../../connector'

async function tableAddOnLoad(this: TableConnector, roomId, tableIndex, gameType) {
  const request = {
    type: 'AddonLoadRequest',
    classObj: {
      tableIndex: tableIndex,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableAddOnLoad: ', err)
    return err
  }
}

export default {
  requestMethod: tableAddOnLoad,
  triggerAction: 'addOnLoadResponse',
}
