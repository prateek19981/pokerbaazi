import { RegularTableConnector } from '../../connector'

async function autoReBuyUserChips(this: RegularTableConnector, roomId, gameType, finalReBuy, doubleReBuy, leaveTourney) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'RebuyAutoButtonRequest',
    classObj: {
      finalRebuy: finalReBuy,
      doubleRebuy: doubleReBuy,
      leaveTourne: leaveTourney,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: autoReBuyUserChips,
  // triggerAction: 'rebuyButtonResponse',
}
