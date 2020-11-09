import * as util from '../../utils'
import { TableConnector } from '../../connector'

function processUserRaiseAction(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'

  this.fireEvent(`${eventType}-pot-info`, util.getPotInfo.call(this, response))
  this.fireEvent(`${eventType}-last-user-turn-details`, util.getUserActionDetails.call(this, response))
  this.fireEvent(`${eventType}-stop-spinner`, null)
  this.fireEvent(`${eventType}-bet-chips`, util.getBetChips.call(this, response))
}

async function gameRaiseAction(this: TableConnector, betAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RaiseRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      betAmount: betAmount,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'UserButtonActionResponse:Raise',
      processMethod: processUserRaiseAction.bind(false)
    }]
  )
}

export default {
  requestMethod: gameRaiseAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Raise',
    processMethod: processUserRaiseAction.bind(true)
  }]
}
