import * as util from '../../utils'
import { TableConnector } from '../../connector'

function processUserFoldAction(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'

  this.fireEvent(`${eventType}-last-user-turn-details`, util.getUserActionDetails.call(this, response))
  this.fireEvent(`${eventType}-stop-spinner`, null)
}

async function gameFoldAction(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'FoldRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'UserButtonActionResponse:Fold',
      processMethod: processUserFoldAction.bind(false)
    }]
  )

}

export default {
  requestMethod: gameFoldAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Fold',
    processMethod: processUserFoldAction.bind(true)
  }]
}
