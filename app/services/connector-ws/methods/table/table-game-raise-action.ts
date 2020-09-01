import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function gameRaiseAction(this: TableConnector, roomId, betAmount, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'RaiseRequest',
    classObj: {
      betAmount: betAmount,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at gameRaiseAction: ', err)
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
  requestMethod: gameRaiseAction,
  triggerAction: 'UserButtonActionResponse:Raise',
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
