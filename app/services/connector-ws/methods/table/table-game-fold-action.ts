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
    result.isFolded = 'fold'
  }

  result.timestamp = source.timestamp

  return result
}

function processUserFoldAction(this: TableConnector, response: any) {
  const stopSpinner = { timestamp: 0 }
  const foldDetails = { seatId: null, timestamp: 0 }

  const userStatus = getUserStatusInfo.call(this, response)

  foldDetails.seatId = userStatus.turnInfo.seatId
  foldDetails.timestamp = response.classObj.timestamp

  stopSpinner.timestamp = response.classObj.timestamp

  // Data events
  this.fireDataEvent('table-player-image-status', userStatus)

  // Animation events
  this.fireAnimationEvent('table-player-image-status', userStatus.turnInfo)
  this.fireAnimationEvent('table-player-badge-status', userStatus.turnInfo)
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
