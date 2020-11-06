import { TableConnector } from '../../connector'

async function setUserAdvanceAction(this: TableConnector, checkKey, betAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'AdvancedCheckUpdateAction', {
      roomId: this._roomId,
      gameType: this._gameType,
      checkKey: checkKey,
      betAmount: betAmount,
      sessionId: session.SESSION_ID,
    }
  )
}

export default {
  requestMethod: setUserAdvanceAction,
  // triggerAction: 'advancePlayerActionResponse',
}
