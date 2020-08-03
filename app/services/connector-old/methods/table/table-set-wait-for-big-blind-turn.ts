import { TableConnector } from '../../connector'

async function setWaitForBigBlindTurn(this: TableConnector, roomId, bbTarget, gameType) {
  const request = {
    type: 'BBTargetRequest',
    classObj: {
      bbTarget: bbTarget,
      roomId: roomId,
      sessionId: this.lobbyConnector._session.SESSION_ID,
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
