import { TableConnector } from '../../connector'

async function tableAutoReBuyTarget(this: TableConnector, roomId, rebuyTarget, gameType) {
  const request = {
    type: 'AutoRebuyTargetRequest',
    classObj: {
      rebuyTarget: rebuyTarget,
      doubleRebuy: true,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableAutoReBuyTarget: ', err)
    return err
  }
}

export default {
  requestMethod: tableAutoReBuyTarget,
  triggerAction: 'autoRebuyTargetResponse',
}
