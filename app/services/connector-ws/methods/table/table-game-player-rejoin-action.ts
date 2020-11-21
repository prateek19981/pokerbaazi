import { TableConnector } from '@services'

function getUserStateInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { seatId: null, state: 'none', timestamp: 0 }

  result.seatId = this.parseInt(source.tableIndex)
  result.timestamp = source.timestamp

  return result
}

function processUserBackAction(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const source = response.classObj

  const gameState: any = { }

  const userState = getUserStateInfo.call(this, response)

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.showPostBlindCheckbox = this.parseBool(source.autoPostBB)
    gameState.gamePostBlind = this.parseBool(source.autoPostBBButtonClicked)
  }

  gameState.timestamp = response.classObj.timestamp

  this.fireEvent('table-state-update', gameState)

  // Animation event

  this.fireEvent('table-user-sit-out', userState)

}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:backaction',
    processMethod: processUserBackAction
  }]
}
