import { TableConnector } from '../../connector'

async function tableStraddle(this: TableConnector, roomId, straddle, gameType) {
  const request = {
    type: 'StraddleRequest',
    classObj: {
      straddle: straddle,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
    this.emit('straddle', { straddle: true })
  } catch (err) {
    console.error('Error at tableStraddle: ', err)
    return err
  }
}

export default {
  requestMethod: tableStraddle,
  triggerAction: 'straddleResponse',
}
