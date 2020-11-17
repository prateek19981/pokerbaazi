import { TableConnector } from '../../connector'

function getUserStatusInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = this.parseString(source.actionPerformed).toLowerCase()
  result.timestamp = source.timestamp

  return result
}

function processUserFoldAction(this: TableConnector, response: any) {

  const userStatus = getUserStatusInfo.call(this, response)

  // Animation event
  // Here we stop spinner animation

  this.fireEvent('table-user-status', userStatus)

}

async function gameFoldAction(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'FoldRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'UserButtonActionResponse:Fold',
      processMethod: processUserFoldAction
    }]
  )

}

export default {
  requestMethod: gameFoldAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Fold',
    processMethod: processUserFoldAction
  }]
}
