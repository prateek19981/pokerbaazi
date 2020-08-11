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

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at setAutoAddOn: ', err)
    return err
  }
}

export default {
  requestMethod: setAutoAddOn,
  triggerAction: 'autoAddOnTargetResponse',
}
