import { TableConnector } from '../../connector'

async function setAutoAddOn(this: TableConnector, roomId, addonTarget, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'AutoAddonTargetRequest',
    classObj: {
      addonTarget: addonTarget,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: setAutoAddOn,
  // triggerAction: 'autoAddOnTargetResponse',
}
