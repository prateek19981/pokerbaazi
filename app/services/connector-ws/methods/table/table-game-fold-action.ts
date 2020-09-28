import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function gameFoldAction(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'FoldRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: gameFoldAction,
  triggerAction: 'UserButtonActionResponse:Fold',
  responseHandlers: [
    {
      processMethod: util.getUserActionDetails,
      mobxEventName: 'lastUserTurnDetails',
    },
    // {
    //   processMethod: util.getAdvanceActionDetails,
    //   mobxEventName: 'advancePlayerAction',
    // },
    {
      processMethod: null,
      mobxEventName: 'stopSpinner',
    },
  ],
}
