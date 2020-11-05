import { RegularTableConnector } from '../../connector'

async function addOnUserChips(this: RegularTableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'AddonRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: addOnUserChips,
  // triggerAction: 'addOnResponse',
}
