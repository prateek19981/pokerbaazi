import { TableConnector } from '../../connector'

async function setWaitForBigBlindTurn(this: TableConnector, roomId, bbTarget, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'BBTargetRequest',
    classObj: {
      bbTarget: bbTarget,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at setWaitForBigBlindTurn: ', err)
    return err
  }
}

export default {
  requestMethod: setWaitForBigBlindTurn,
  triggerAction: 'BBTargetResponse',
}
