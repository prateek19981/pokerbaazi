import * as util from '../../utils'
import { TableConnector } from '../../connector'

// Here we stop spinner animation.
function processUserCheckAction(this: TableConnector, response, isAutoResponse) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.userAction = util.getUserActionDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-check-action', data)
}

function processAutoUserCheckAction(this: TableConnector, response, isAutoResponse) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.userAction = util.getUserActionDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-check-action', data)

  // this.fireEvent(`${eventType}-stop-spinner`, null)
}

async function gameCheckAction(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'CheckRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    },
    [{
      triggerAction: 'UserButtonActionResponse:Check',
      processMethod: processUserCheckAction
    }]
  )

}

export default {
  requestMethod: gameCheckAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Check',
    processMethod: processAutoUserCheckAction
  }]
}
