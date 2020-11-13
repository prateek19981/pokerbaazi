import * as util from '../../utils'
import { TableConnector } from '../../connector'

// Here we stop spinner animation.
function processUserCallAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.potInfo = util.getPotInfo.call(this, response)
    data.userAction = util.getUserActionDetails.call(this, response)
    data.betChipsDetails = util.getBetChips.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-call-action', data)

  // this.fireEvent('table-pot-info', util.getPotInfo.call(this, response))
  // this.fireEvent('table-last-user-turn-details', util.getUserActionDetails.call(this, response))
  // // this.fireEvent('table-stop-spinner`, null)
  // this.fireEvent('table-bet-chips', util.getBetChips.call(this, response))
}

function processAutoUserCallAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.potInfo = util.getPotInfo.call(this, response)
    data.userAction = util.getUserActionDetails.call(this, response)
    data.betChipsDetails = util.getBetChips.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-call-action', data)

  // this.fireEvent('table-auto-pot-info', util.getPotInfo.call(this, response))
  // this.fireEvent('table-auto-last-user-turn-details', util.getUserActionDetails.call(this, response))
  // // this.fireEvent('table-auto-stop-spinner`, null)
  // this.fireEvent('table-auto-bet-chips', util.getBetChips.call(this, response))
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
      processMethod: processUserCallAction
    }]
  )
}

export default {
  requestMethod: gameCallAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Call',
    processMethod: processAutoUserCallAction
  }]
}
