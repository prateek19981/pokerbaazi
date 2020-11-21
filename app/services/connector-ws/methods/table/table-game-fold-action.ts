import { TableConnector } from '../../connector'

function getUserStatusInfo(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const source = response.classObj
  const result: any = {
    turnInfo: {
      seatId: null,
      status: 'none'
    },
    timestamp: 0
  }

  result.turnInfo.seatId = this.parseInt(source.tableIndex)
  result.turnInfo.status = this.parseString(source.actionPerformed).toLowerCase()
  if (this.parseInt(source.userId) === session.USER_ID) {
    result.userState = 'fold'
  }
  result.timestamp = source.timestamp

  return result
}

function processUserFoldAction(this: TableConnector, response: any) {
  const stopSpinner = { timestamp: 0 }
  const removeCards = { removeCardsInfo: { seatId: null }, timestamp: 0 }

  const userStatus = getUserStatusInfo.call(this, response)

  removeCards.removeCardsInfo.seatId = userStatus.turnInfo.seatId
  removeCards.timestamp = response.classObj.timestamp

  stopSpinner.timestamp = response.classObj.timestamp

  // Animation events

  this.fireEvent('table-user-status', userStatus)
  this.fireEvent('table-stop-spinner', stopSpinner)
  this.fireEvent('table-remove-cards', removeCards)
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
