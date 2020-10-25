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
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Fold',
    mobxEventName: 'lastUserTurnDetails',
    processMethod: util.getUserActionDetails,
  }, {
    triggerAction: 'UserButtonActionResponse:Fold',
    mobxEventName: 'stopSpinner',
    processMethod: null,
  }],
}
