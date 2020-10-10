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

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: gameRaiseAction,
  triggerAction: 'UserButtonActionResponse:Raise',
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
