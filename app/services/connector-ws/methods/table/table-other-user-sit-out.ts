import { TableConnector } from '@services'

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: false }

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
  const userState = { seatId: null, state: null, timestamp: 0 }

  const { gamePostBlind, showPostBlindCheckbox } = getPostBlindInfo.call(this, response)

  userState.seatId = this.parseInt(source.tableIndex)
  userState.state = 'sitOut'
  userState.timestamp = source.timestamp

  // gameState.userInGame = false // FIXME: isPlaying will be false when we chooses to sit out.

  gameState.gamePostBlind = gamePostBlind
  gameState.showPostBlindCheckbox = showPostBlindCheckbox
  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.userState = 'sitOut'
    gameState.userInGame = false
    gameState.isAutoSitout = this.parseBool(source.autoBurstSitOut)
  }
  gameState.timestamp = source.timestamp

  this.fireDataEvent('table-state-update', gameState)

  // Animation event
  this.fireAnimationEvent('table-player-image-status', userState)
  this.fireAnimationEvent('table-player-badge-status', userState)

}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:sitaction',
    processMethod: processUserSitAction
  }]
}
