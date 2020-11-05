import * as util from './utils'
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

  const response = await this._socket.emitAsync('request', request)

return true
}

export default {
  requestMethod: gameRaiseAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Raise',
    mobxEventName: 'potInfo',
    processMethod: util.getPotInfo,
  }, {
    triggerAction: 'UserButtonActionResponse:Raise',
    mobxEventName: 'lastUserTurnDetails',
    processMethod: util.getUserActionDetails,
  }, {
    triggerAction: 'UserButtonActionResponse:Raise',
    mobxEventName: 'stopSpinner',
    processMethod: null,
  }, {
    triggerAction: 'UserButtonActionResponse:Raise',
    mobxEventName: 'betChips',
    processMethod: util.getBetChips,
  }]
}
