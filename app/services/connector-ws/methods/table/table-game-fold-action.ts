import * as util from './utils'
import { TableConnector } from '../../connector'

function processUserFoldAction(this: TableConnector, data) {
  this.emit('lastUserTurnDetails', util.getUserActionDetails(data))
  this.emit('stopSpinner', data)
}

async function gameFoldAction(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'FoldRequest', {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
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
