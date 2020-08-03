import { TableConnector } from '../../connector'

async function tableReBuyButton(
  this: TableConnector,
  roomId,
  gameType,
  finalReBuy,
  doubleReBuy,
  leaveTourney,
) {
  const request = {
    type: 'RebuyAutoButtonRequest',
    classObj: {
      finalRebuy: finalReBuy,
      doubleRebuy: doubleReBuy,
      leaveTourne: leaveTourney,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableReBuyButton: ', err)
    return err
  }
}

export default {
  requestMethod: tableReBuyButton,
  triggerAction: 'rebuyButtonResponse',
}
