import { RegularTableConnector } from '../../connector'

async function getUserAddOnAvailability(this: RegularTableConnector, roomId, tableIndex, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'AddonLoadRequest',
    classObj: {
      tableIndex: tableIndex,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: getUserAddOnAvailability,
  // triggerAction: 'addOnLoadResponse',
}
