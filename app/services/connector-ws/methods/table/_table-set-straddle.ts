import { RegularTableConnector } from '../../connector'

async function setStraddle(this: RegularTableConnector, roomId, straddle, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'StraddleRequest',
    classObj: {
      straddle: straddle,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
  // this.emit('straddle', { straddle: true })
}

export default {
  requestMethod: setStraddle,
  // triggerAction: 'straddleResponse',
}
