import { TableConnector } from '@services'

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: false, timestamp: null }

  if (this.parseBool(source.autoPostBB) && !this.parseBool(source.autoPostBBButtonClicked)) {
    result.gamePostBlind = false
    result.showPostBlindCheckbox = true
  } else if (this.parseBool(source.autoPostBB) && this.parseBool(source.autoPostBBButtonClicked)) {
    result.gamePostBlind = true
    result.showPostBlindCheckbox = true
  }

  return result
}

function processUserSitAction(this: TableConnector, response: any) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const gameState: any = { gamePostBlind: false, showPostBlindCheckbox: false, timestamp: 0 }
  const userState = { seatId: null, status: null, timestamp: 0 }
  const hideState = { timestamp: null }

  const postBlinds = getPostBlindInfo.call(this, response)

  userState.seatId = this.parseInt(source.tableIndex)
  userState.status = 'sitOut'
  userState.timestamp = source.timestamp

  // gameState.gamePostBlind = gamePostBlind
  // gameState.showPostBlindCheckbox = showPostBlindCheckbox

  gameState.timestamp = null

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.isSitOut = true
    gameState.userInGame = this.isTourney
    gameState.isAutoSitout = this.parseBool(source.autoBurstSitOut)

    // Show/Hide rejoin
    this.fireAnimationEvent('table-player-extra-timer-hide', hideState)
    this.fireAnimationEvent('table-rejoin-show', gameState)

    if (!this.isTourney) {
      if (postBlinds.showPostBlindCheckbox && !this.isTourney) {
        this.fireAnimationEvent('table-post-blinds-show', postBlinds)
      } else {
        this.fireAnimationEvent('table-post-blinds-hide', postBlinds)
      }
    }

    this.fireDataEvent('table-state-update', gameState) // Remove this??

  }

  // Animation events
  this.fireAnimationEvent('table-player-image-status', userState)
  this.fireAnimationEvent('table-player-badge-status', userState)

}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:sitaction',
    processMethod: processUserSitAction
  }]
}
