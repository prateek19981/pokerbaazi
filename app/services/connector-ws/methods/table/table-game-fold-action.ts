import * as util from './utils'
import { TableConnector } from '../../connector'

function processUserFoldAction(this: TableConnector, data) {
  this.emit('lastUserTurnDetails', util.getUserActionDetails.call(this, data))
  this.emit('stopSpinner', data)
}

async function gameFoldAction(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'FoldRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'UserButtonActionResponse:Fold',
      processMethod: processUserFoldAction,
    }]
  )
  return true
}

export default {
  requestMethod: gameFoldAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Fold',
    processMethod: processUserFoldAction,
  }]
}
