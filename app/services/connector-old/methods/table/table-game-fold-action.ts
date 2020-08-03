import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function gameFoldAction(this: TableConnector, roomId, gameType) {
  const request = {
    type: 'FoldRequest',
    classObj: {
      roomId: roomId,
      sessionId: this.lobbyConnector._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at gameFoldAction: ', err)
    return err
  }
}

export default {
  requestMethod: gameFoldAction,
  triggerAction: 'UserButtonActionResponse:Fold',
  responseHandlers: [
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
  ],
}
