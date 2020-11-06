import * as util from './utils'
import { TableConnector } from '../../connector'

function processUserRaiseAction(this: TableConnector, data) {
  this.emit('potInfo', util.getPotInfo(data))
  this.emit('lastUserTurnDetails', util.getUserActionDetails(data))
  this.emit('stopSpinner', null)
  this.emit('betChips', util.getBetChips(data))
}

async function gameRaiseAction(this: TableConnector, betAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RaiseRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      betAmount: betAmount,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'UserButtonActionResponse:Raise',
      processMethod: processUserRaiseAction,
    }]
  )

  return true
}

export default {
  requestMethod: gameRaiseAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Raise',
    processMethod: processUserRaiseAction,
  }]
}
