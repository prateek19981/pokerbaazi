import { TableConnector } from '../../connector'

async function setUserAdvanceAction(this: TableConnector, roomId, checkKey, betAmount, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'AdvancedCheckUpdateAction', {
      checkKey: checkKey,
      betAmount: betAmount,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )
}

export default {
  requestMethod: setUserAdvanceAction,
  // triggerAction: 'advancePlayerActionResponse',
}
