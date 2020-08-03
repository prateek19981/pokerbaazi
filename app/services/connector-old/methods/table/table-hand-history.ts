import { TableConnector } from '../../connector'

async function tableHandHistory(this: TableConnector, roomId, gameType) {
  const request = {
    type: 'HandHistoryRequest',
    classObj: {
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableHandHistory: ', err)
    return err
  }
}

export default {
  requestMethod: tableHandHistory,
  triggerAction: 'handHistoryResponse',
}
