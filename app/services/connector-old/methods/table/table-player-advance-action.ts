import { TableConnector } from '../../connector'

async function tablePlayerAdvanceAction(
  this: TableConnector,
  roomId,
  checkKey,
  betAmount,
  gameType,
) {
  const request = {
    type: 'AdvancedCheckUpdateAction',
    classObj: {
      checkKey: checkKey,
      betAmount: betAmount,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tablePlayerAdvanceAction: ', err)
    return err
  }
}

export default {
  requestMethod: tablePlayerAdvanceAction,
  triggerAction: 'advancePlayerActionResponse',
}
