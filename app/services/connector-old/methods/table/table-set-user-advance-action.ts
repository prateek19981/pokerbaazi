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

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at setUserAdvanceAction: ', err)
    return err
  }
}

export default {
  requestMethod: setUserAdvanceAction,
  triggerAction: 'advancePlayerActionResponse',
}
