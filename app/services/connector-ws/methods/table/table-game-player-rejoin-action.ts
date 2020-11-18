import { TableConnector } from '@services'

function getUserStateInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { seatId: null, state: 'none', timestamp: 0 }

  result.seatId = this.parseInt(source.tableIndex)
  result.timestamp = source.timestamp

  return result
}

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: false }

  if (this.parseBool(source.autoPostBB) && !this.parseBool(source.autoPostBBButtonClicked)) {
    result.gamePostBlind = true
  } else {
    result.showPostBlindCheckbox = true
  }

  return result
}

function processUserBackAction(this: TableConnector, response: any) {

  const gameState: any = { }

  const userState = getUserStateInfo.call(this, response)
  const { gameShowPostBlind, showPostBlindCheckbox } = getPostBlindInfo.call(this, response)

  gameState.gameShowPostBlind = gameShowPostBlind
  gameState.showPostBlindCheckbox = showPostBlindCheckbox
  gameState.timestamp = response.classObj.timestamp

  this.fireEvent('table-game-state', gameState)

  // Animation event

  this.fireEvent('table-user-sit-out', userState)

}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:backAction',
    processMethod: processUserBackAction
  }]
}
