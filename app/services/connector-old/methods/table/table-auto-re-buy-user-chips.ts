import { TableConnector } from '../../connector'

async function autoReBuyUserChips(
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
      sessionId: this.lobbyConnector._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at autoReBuyUserChips: ', err)
    return err
  }
}

export default {
  requestMethod: autoReBuyUserChips,
  triggerAction: 'rebuyButtonResponse',
}
