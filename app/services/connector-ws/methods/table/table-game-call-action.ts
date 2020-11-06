import * as util from './utils'
import { TableConnector } from '../../connector'

function processUserCallAction(this: TableConnector, data) {
  this.emit('potInfo', util.getPotInfo.call(this, data))
  this.emit('lastUserTurnDetails', util.getUserActionDetails.call(this, data))
  this.emit('stopSpinner', data)
  this.emit('betChips', util.getBetChips.call(this, data))
}

async function gameCallAction(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'CallRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    },
    [{
      triggerAction: 'UserButtonActionResponse:Call',
      processMethod: processUserCallAction,
    }]
  )
  return true
}

export default {
  requestMethod: gameCallAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Call',
    processMethod: processUserCallAction
  }]
}
