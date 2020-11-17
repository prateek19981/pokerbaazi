import { TableConnector } from '../../connector'

function getUserTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    turnInfo: {
      seatId: null,
      turnAction: ''
    },
    timestamp: 0
  }

  result.turnInfo.seatId = this.parseInt(source.tableIndex)
  result.turnInfo.turnAction = this.parseString(source.actionPerformed).toLowerCase()
  result.timestamp = source.timestamp

  return result
}

function processUserCheckAction(this: TableConnector, response: any) {

  const stopSpinner = { timestamp: 0 }

  const userTurn = getUserTurnInfo.call(this, response)

  stopSpinner.timestamp = response.classObj.timestamp

  // Animation event
  // Here we stop spinner animation

  this.fireEvent('table-user-turn', userTurn)
  this.fireEvent('table-stop-spinner', stopSpinner)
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
    processMethod: processUserCheckAction
  }]
}
