import { TableConnector } from '../../connector'

function getUserActionInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.turnSeatId = this.parseInt(source.tableIndex)
  result.turnAction = this.parseString(source.actionPerformed).toLowerCase()
  result.timestamp = source.timestamp

  return result
}

function processUserCheckAction(this: TableConnector, response: any) {

  const userAction = getUserActionInfo.call(this, response)

  // Animation event
  // Here we stop spinner animation

  this.fireEvent('table-user-action', userAction)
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
