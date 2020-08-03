import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function tableCheck(this: TableConnector, roomId, gameType) {
  const request = {
    type: 'CheckRequest',
    classObj: {
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableCheck: ', err)
    return err
  }
}

export default {
  requestMethod: tableCheck,
  triggerAction: 'UserButtonActionResponse:Check',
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
