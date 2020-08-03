import { TableConnector } from '../../connector'

async function tableReBuyLoad(this: TableConnector, roomId, gameType, tableIndex) {
  const request = {
    type: 'RebuyLoadRequest',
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
    console.error('Error at tableReBuyLoad: ', err)
    return err
  }
}

export default {
  requestMethod: tableReBuyLoad,
  triggerAction: 'rebuyLoadResponse',
}
