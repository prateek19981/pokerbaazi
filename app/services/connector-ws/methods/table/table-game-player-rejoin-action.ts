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
  const reJoinHideState: any = { }

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.isSitOut = false
    gameState.showPostBlindCheckbox = this.parseBool(source.autoPostBB)
    gameState.gamePostBlind = this.parseBool(source.autoPostBBButtonClicked)
  }

  gameState.timestamp = null
  reJoinHideState.timestamp = null

  // Data event
  this.fireDataEvent('table-player-rejoin-state-update', gameState)

  // Animation events
  this.fireAnimationEvent('table-player-image-status', userState)
  this.fireAnimationEvent('table-player-badge-status', userState)

  if (this.parseInt(source.userId) === session.USER_ID) {

    if (!gameState.isSitOut) {
      this.fireAnimationEvent('table-rejoin-hide', reJoinHideState)
    }

    // Show/Hide post blinds
    if (!this.isTourney) {
      if (gameState.showPostBlindCheckbox && !this.isTourney) {
        this.fireAnimationEvent('table-post-blinds-show', gameState)
      } else {
        this.fireAnimationEvent('table-post-blinds-hide', reJoinHideState)
      }
    }
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:backaction',
    processMethod: processUserBackAction
  }]
}
