import { TableConnector } from '@services'

function getUserStateInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const result = {
    seatId: this.parseInt(source.tableIndex),
    status: !this.isTourney ? 'waitingForBlinds' : 'none',
    timestamp: source.timestamp
  }

  return result
}

function processUserBackAction(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const source = response.classObj

  const gameState: any = { }

  const userState = getUserStateInfo.call(this, response)

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.isSitOut = false
    gameState.showPostBlindCheckbox = this.parseBool(source.autoPostBB)
    gameState.gamePostBlind = this.parseBool(source.autoPostBBButtonClicked)
  }

  gameState.timestamp = response.classObj.timestamp

  // Data event
  this.fireDataEvent('table-state-update', gameState)

  // Animation event
  this.fireAnimationEvent('table-player-image-status', userState)
  this.fireAnimationEvent('table-player-badge-status', userState)

}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:backaction',
    processMethod: processUserBackAction
  }]
}
