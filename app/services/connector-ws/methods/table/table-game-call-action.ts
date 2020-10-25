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

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: gameCallAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Call',
    mobxEventName: 'totalPotInfo',
    processMethod: util.getTotalPotInfo,
  }, {
    triggerAction: 'UserButtonActionResponse:Call',
    mobxEventName: 'lastUserTurnDetails',
    processMethod: util.getUserActionDetails,
  }, {
    triggerAction: 'UserButtonActionResponse:Call',
    mobxEventName: 'stopSpinner',
    processMethod: null,
  }, {
    triggerAction: 'UserButtonActionResponse:Call',
    mobxEventName: 'betChips',
    processMethod: util.getBetChips,
  }],
}
