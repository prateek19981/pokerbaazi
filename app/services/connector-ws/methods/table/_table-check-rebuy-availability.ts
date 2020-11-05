import { RegularTableConnector } from '../../connector'

async function reBuyAvailability(this: RegularTableConnector, roomId, gameType, tableIndex) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'RebuyLoadRequest',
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
  requestMethod: reBuyAvailability,
  // triggerAction: 'rebuyLoadResponse',
}
