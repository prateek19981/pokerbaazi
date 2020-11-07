import * as util from './utils'
import { TableConnector } from '../../connector'

function processUserRaiseAction(this: TableConnector, response) {
  this.emit('potInfo', util.getPotInfo.call(this, response))
  this.emit('lastUserTurnDetails', util.getUserActionDetails.call(this, response))
  this.emit('stopSpinner', response)
  this.emit('betChips', util.getBetChips.call(this, response))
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
      processMethod: processUserRaiseAction,
    }]
  )
}

export default {
  requestMethod: gameRaiseAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Raise',
    processMethod: processUserRaiseAction,
  }]
}
