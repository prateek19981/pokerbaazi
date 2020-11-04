import { RegularTableConnector } from '../../connector'

async function quit(this: RegularTableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'QuitTableRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
  this.emit('quitTable', { isSuccess: true })
}

export default {
  requestMethod: quit,
  // triggerAction: 'quitTableResponse',
}
