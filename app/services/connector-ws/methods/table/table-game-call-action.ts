import * as util from '../../utils'
import { TableConnector } from '../../connector'

function processUserCallAction(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'

  this.fireEvent(`${eventType}-pot-info`, util.getPotInfo.call(this, response))
  this.fireEvent(`${eventType}-last-user-turn-details`, util.getUserActionDetails.call(this, response))
  this.fireEvent(`${eventType}-stop-spinner`, null)
  this.fireEvent(`${eventType}-bet-chips`, util.getBetChips.call(this, response))
}

async function gameCallAction(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'CallRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    },
    [{
      triggerAction: 'UserButtonActionResponse:Call',
      processMethod: processUserCallAction.bind(false)
    }]
  )
}

export default {
  requestMethod: gameCallAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Call',
    processMethod: processUserCallAction.bind(true)
  }]
}
