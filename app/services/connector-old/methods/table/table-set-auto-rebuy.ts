import { TableConnector } from '../../connector'

async function setAutoReBuy(this: TableConnector, roomId, rebuyTarget, gameType) {
  const request = {
    type: 'AutoRebuyTargetRequest',
    classObj: {
      rebuyTarget: rebuyTarget,
      doubleRebuy: true,
      roomId: roomId,
      sessionId: this.lobbyConnector._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at setAutoReBuy: ', err)
    return err
  }
}

export default {
  requestMethod: setAutoReBuy,
  triggerAction: 'autoRebuyTargetResponse',
}
