import * as util from './utils'
import { TableConnector } from '../../connector'

function processUserCheckAction(this: TableConnector, data) {
  this.emit('lastUserTurnDetails', util.getUserActionDetails.call(this, data))
  this.emit('stopSpinner', data)
}

async function gameCheckAction(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'CheckRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    },
    [{
      triggerAction: 'UserButtonActionResponse:Check',
      processMethod: processUserCheckAction,
    }]
  )

  return true
}

export default {
  requestMethod: gameCheckAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Check',
    processMethod: processUserCheckAction,
  }]
}
