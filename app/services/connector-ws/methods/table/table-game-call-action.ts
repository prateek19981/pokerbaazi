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
  triggerAction: 'UserButtonActionResponse:Call',
  responseHandlers: [
    {
      processMethod: util.getTotalPotInfo,
      mobxEventName: 'totalPotInfo',
    },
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
    {
      processMethod: util.getBetChips,
      mobxEventName: 'betChips',
    },
  ],
}
