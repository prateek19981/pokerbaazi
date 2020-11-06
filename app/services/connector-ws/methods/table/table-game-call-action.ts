import * as util from './utils'
import { TableConnector } from '../../connector'

function processUserCallAction(this: TableConnector, data) {
  this.emit('potInfo', util.getPotInfo(data))
  this.emit('lastUserTurnDetails', util.getUserActionDetails(data))
  this.emit('stopSpinner', data)
  this.emit('betChips', util.getBetChips(data))
}

async function gameCallAction(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'CallRequest', {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
    [{
      triggerAction: 'UserButtonActionResponse:Call',
      processMethod: processUserCallAction,
    }]
  )
  return true
}

export default {
  requestMethod: gameCallAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Call',
    processMethod: processUserCallAction
  }]
}
