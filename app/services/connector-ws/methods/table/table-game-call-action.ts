import * as util from './utils'
import { TableConnector } from '../../connector'

function processUserCallAction(this: TableConnector, response) {
  this.emit('potInfo', util.getPotInfo.call(this, response))
  this.emit('lastUserTurnDetails', util.getUserActionDetails.call(this, response))
  this.emit('stopSpinner', response)
  this.emit('betChips', util.getBetChips.call(this, response))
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
      processMethod: processUserCallAction,
    }]
  )
}

export default {
  requestMethod: gameCallAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Call',
    processMethod: processUserCallAction
  }]
}
