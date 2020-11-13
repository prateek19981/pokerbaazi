import * as util from '../../utils'
import { TableConnector } from '../../connector'

// Here we stop spinner animation.
function processUserFoldAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.userAction = util.getUserActionDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-fold-action', data)

  // this.fireEvent(`${eventType}-stop-spinner`, null)
}

function processAutoUserFoldAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.userAction = util.getUserActionDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-fold-action', data)

  // this.fireEvent(`${eventType}-stop-spinner`, null)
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
      processMethod: processUserFoldAction
    }]
  )

}

export default {
  requestMethod: gameFoldAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Fold',
    processMethod: processAutoUserFoldAction
  }]
}
