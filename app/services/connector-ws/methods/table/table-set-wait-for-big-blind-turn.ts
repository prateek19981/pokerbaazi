import { TableConnector } from '../../connector'

async function setWaitForBigBlindTurn(this: TableConnector, bbTarget) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'BBTargetRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      bbTarget: bbTarget ? 1 : 0,
      sessionId: session.SESSION_ID,
    }
  )
}

export default {
  requestMethod: setWaitForBigBlindTurn,
  // triggerAction: 'BBTargetResponse',
}
