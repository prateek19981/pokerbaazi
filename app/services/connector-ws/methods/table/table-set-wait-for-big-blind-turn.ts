import { TableConnector } from '../../connector'

async function setWaitForBigBlindTurn(this: TableConnector, roomId, bbTarget, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'BBTargetRequest', {
      bbTarget: bbTarget ? 1 : 0,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )
}

export default {
  requestMethod: setWaitForBigBlindTurn,
  // triggerAction: 'BBTargetResponse',
}
