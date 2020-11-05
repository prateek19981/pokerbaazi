import { TableConnector } from '../../connector'

async function setWaitForBigBlindTurn(this: TableConnector, roomId, bbTarget, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'BBTargetRequest',
    classObj: {
      bbTarget: bbTarget ? 1 : 0,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: setWaitForBigBlindTurn,
  // triggerAction: 'BBTargetResponse',
}
