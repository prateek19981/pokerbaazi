import { TableConnector } from '@services'

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: false }

  if (this.parseBool(source.autoPostBB) && !this.parseBool(source.autoPostBBButtonClicked)) {
    result.gamePostBlind = false
    result.showPostBlindCheckbox = true
  } else {
    result.gamePostBlind = true
    result.showPostBlindCheckbox = true
  }

  return result
}

function processUserSitAction(this: TableConnector, response: any) {
  const source = response.classObj
  const uiState = { gameShowPostBlind: false, showPostBlindCheckbox: false, timestamp: 0 }
  const userState = { seatId: null, state: null, timestamp: 0 }

  const { gameShowPostBlind, showPostBlindCheckbox } = getPostBlindInfo.call(this, response)

  userState.seatId = this.parseInt(source.tableIndex)
  userState.state = 'SittingOut'
  userState.timestamp = source.timestamp

  // gameState.userInGame = false // FIXME: isPlaying will be false when we chooses to sit out.

  uiState.gameShowPostBlind = gameShowPostBlind
  uiState.showPostBlindCheckbox = showPostBlindCheckbox
  uiState.timestamp = source.timestamp

  this.fireEvent('table-ui-state', uiState)
  this.fireEvent('table-user-sit-out', userState)

}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:sitaction',
    processMethod: processUserSitAction
  }]
}
