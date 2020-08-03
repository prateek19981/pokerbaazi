import { TableConnector } from '../../connector'

async function tableAutoAddOnTarget(this: TableConnector, roomId, addonTarget, gameType) {
  const request = {
    type: 'AutoAddonTargetRequest',
    classObj: {
      addonTarget: addonTarget,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableAutoAddOnTarget: ', err)
    return err
  }
}

export default {
  requestMethod: tableAutoAddOnTarget,
  triggerAction: 'autoAddOnTargetResponse',
}
