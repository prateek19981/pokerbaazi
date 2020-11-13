import * as util from '../../utils'
import { TableConnector } from '../../connector'

function processUserRaiseAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.potInfo = util.getPotInfo.call(this, response)
    data.userAction = util.getUserActionDetails.call(this, response)
    data.betChipsDetails = util.getBetChips.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-raise-action', data)

  // this.fireEvent(`${eventType}-stop-spinner`, null)
}

function processAutoUserRaiseAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.potInfo = util.getPotInfo.call(this, response)
    data.userAction = util.getUserActionDetails.call(this, response)
    data.betChipsDetails = util.getBetChips.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-raise-action', data)

  // this.fireEvent(`${eventType}-stop-spinner`, null)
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
      processMethod: processUserRaiseAction
    }]
  )
}

export default {
  requestMethod: gameRaiseAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Raise',
    processMethod: processAutoUserRaiseAction
  }]
}
