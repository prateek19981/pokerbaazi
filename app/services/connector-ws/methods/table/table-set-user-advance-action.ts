import { TableConnector } from '../../connector'

async function setUserAdvanceAction(this: TableConnector, roomId, checkKey, betAmount, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'AdvancedCheckUpdateAction',
    classObj: {
      checkKey: checkKey,
      betAmount: betAmount,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: setUserAdvanceAction,
  // triggerAction: 'advancePlayerActionResponse',
}
