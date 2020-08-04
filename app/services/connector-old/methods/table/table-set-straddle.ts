import { TableConnector } from '../../connector'

async function setStraddle(this: TableConnector, roomId, straddle, gameType) {
  const request = {
    type: 'StraddleRequest',
    classObj: {
      straddle: straddle,
      roomId: roomId,
      sessionId: this.lobbyConnector._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
    this.emit('straddle', { straddle: true })
  } catch (err) {
    console.error('Error at setStraddle: ', err)
    return err
  }
}

export default {
  requestMethod: setStraddle,
  triggerAction: 'straddleResponse',
}
