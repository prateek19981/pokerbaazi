import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function tableRaise(this: TableConnector, roomId, betAmount, gameType) {
  const request = {
    type: 'RaiseRequest',
    classObj: {
      betAmount: betAmount,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableRaise: ', err)
    return err
  }
}

export default {
  requestMethod: tableRaise,
  triggerAction: 'UserButtonActionResponse:Raise',
  responseHandlers: [
    {
      processMethod: util.tableActionTotalPotResponseHandler,
      mobxEventName: 'totalPotInfo',
    },
    {
      processMethod: util.tableActionSeatResponseHandler,
      mobxEventName: 'seat',
    },
    {
      processMethod: util.tableActionAdvanceResponseHandler,
      mobxEventName: 'advancePlayerAction',
    },
    {
      processMethod: null,
      mobxEventName: 'stopSpinner',
    },
  ],
}
