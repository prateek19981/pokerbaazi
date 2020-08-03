import { TableConnector } from '../../connector'

async function tableBbTarget(this: TableConnector, roomId, bbTarget, gameType) {
  const request = {
    type: 'BBTargetRequest',
    classObj: {
      bbTarget: bbTarget,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableBbTarget: ', err)
    return err
  }
}

export default {
  requestMethod: tableBbTarget,
  triggerAction: 'BBTargetResponse',
}
