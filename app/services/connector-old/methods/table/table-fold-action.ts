import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function tableFold(this: TableConnector, roomId, gameType) {
  const request = {
    type: 'FoldRequest',
    classObj: {
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableFold: ', err)
    return err
  }
}

export default {
  requestMethod: tableFold,
  triggerAction: 'UserButtonActionResponse:Fold',
  responseHandlers: [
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
