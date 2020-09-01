import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function gameCallAction(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'CallRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at GameCallAction: ', err)
    return err
  }
}

function betChips(res) {
  if (!res) return {}
  return {
    seatId: res.tableIndex,
    betAmount: res.betAmount,
  }
}

export default {
  requestMethod: gameCallAction,
  triggerAction: 'UserButtonActionResponse:Call',
  responseHandlers: [
    {
      processMethod: util.actionTotalPotResponseHandler,
      mobxEventName: 'totalPotInfo',
    },
    {
      processMethod: util.actionSeatResponseHandler,
      mobxEventName: 'lastUserTurnDetails',
    },
    {
      processMethod: util.actionAdvanceResponseHandler,
      mobxEventName: 'advancePlayerAction',
    },
    {
      processMethod: null,
      mobxEventName: 'stopSpinner',
    },
    {
      processMethod: betChips,
      mobxEventName: 'betChips',
    },
  ],
}
