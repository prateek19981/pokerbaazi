import { RegularTableConnector } from '../../connector'

async function setAutoReBuy(this: RegularTableConnector, roomId, rebuyTarget, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'AutoRebuyTargetRequest',
    classObj: {
      rebuyTarget: rebuyTarget,
      doubleRebuy: true,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: setAutoReBuy,
  // triggerAction: 'autoRebuyTargetResponse',
}
