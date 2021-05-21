import { TableConnector } from '../../connector'

function getUserStatusInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    seatId: null,
    status: 'none',
    gameHandId: null,
    timestamp: 0
  }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = this.parseString(source.actionPerformed).toLowerCase()
  result.gameHandId = this.parseInt(source.playGroupId)
  result.timestamp = source.timestamp

  return result
}

function processUserCheckAction(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const stopSpinner = { timestamp: 0 }

  const userStatus = getUserStatusInfo.call(this, response)

  stopSpinner.timestamp = source.timestamp

  // Animation events
  if (this.parseInt(source.userId) === session.USER_ID) {
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }
  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
}

async function gameCheckAction(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'CheckRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
      },
      [{
        triggerAction: 'UserButtonActionResponse:Check',
        processMethod: processUserCheckAction,
      }],
    )
  } catch (err) {
    // Handle Error
  }

}

export default {
  requestMethod: gameCheckAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Check',
    processMethod: processUserCheckAction
  }]
}
