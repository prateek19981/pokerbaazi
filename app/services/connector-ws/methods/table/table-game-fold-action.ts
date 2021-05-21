import { TableConnector } from '../../connector'

function getUserStatusInfo(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const source = response.classObj
  const result: any = {
    seatId: null,
    status: 'none',
  }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = this.parseString(source.actionPerformed).toLowerCase()

  if (this.parseInt(source.userId) === session.USER_ID) {
    result.isFolded = 'fold'
  }

  result.timestamp = source.timestamp

  return result
}

function processUserFoldAction(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const stopSpinner = { gameHandId: null, timestamp: 0 }
  const foldDetails = { seatId: null, timestamp: 0 }

  const userStatus = getUserStatusInfo.call(this, response)

  foldDetails.seatId = userStatus.seatId
  foldDetails.timestamp = source.timestamp

  stopSpinner.gameHandId = this.parseInt(source.playGroupId)
  stopSpinner.timestamp = source.timestamp

  // Data event
  this.fireDataEvent('table-player-fold-action', userStatus)

  // Animation events
  if (this.parseInt(source.userId) === session.USER_ID) {
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }

  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)

  if (userStatus.isFolded) {
    this.fireAnimationEvent('table-deal-cards-dim-cards', foldDetails)
  } else {
    this.fireAnimationEvent('table-deal-cards-remove-cards', foldDetails)
  }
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
