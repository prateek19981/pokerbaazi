import { TableConnector } from '../../connector'

function getGameStateInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.userSeatId = this.parseInt(source.tableIndex)
  result.userSeated = true
  result.userState = 'WaitForBB'
  // result.ritCheckBox = this.parseBool(source.ritCheckBox)

  return result
}

function getJoinSeatInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.state = 'WaitForBB' // FIXME: 'WaitForBB' caption only for cash games not for tournaments.
  result.stake = this.parseInt(source.tempBetBalance)
  result.username = this.parseString(source.userName)
  result.userId = this.parseInt(source.userId)
  result.avatarId = this.parseInt(source.avatarNumber)
  result.level = this.parseString(source.tierLevelName)
  result.cards = []

  return result
}

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: true }
  return result
}

function processUserJoinGame(this: TableConnector, response: any) {
  const gameState = { userState: null, userSeatId: null, userSeated: false, timestamp: 0 }
  const uiState = { gameShowPostBlind: false, showPostBlindCheckbox: false, timestamp: 0 }

  const joinSeat = getJoinSeatInfo.call(this, response)
  const { userSeatId, userSeated, userState } = getGameStateInfo.call(this, response)
  const { gameShowPostBlind, showPostBlindCheckbox } = getPostBlindInfo.call(this, response)

  gameState.userSeatId = userSeatId
  gameState.userSeated = userSeated
  gameState.userState = userState
  gameState.timestamp = response.classObj.timestamp

  uiState.gameShowPostBlind = gameShowPostBlind
  uiState.showPostBlindCheckbox = showPostBlindCheckbox
  uiState.timestamp = response.classObj.timestamp

  this.fireEvent('table-game-state', gameState)
  this.fireEvent('table-ui-state', uiState)

  this.fireEvent('table-join-seat', joinSeat)

}

function processAutoUserJoinGame(this: TableConnector, response: any) {
  const result = { joinSeat: null, timestamp: 0 }
  const joinSeat = getJoinSeatInfo.call(this, response)

  result.joinSeat = joinSeat
  result.timestamp = response.classObj.timestamp

  this.fireEvent('table-join-seat', result)
}

async function joinGame(this: TableConnector, seatId, buyInAmount, autoBuyIn) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'JoinTableRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      tempBalance: buyInAmount,
      tableIndex: seatId,
      autoBuyin: autoBuyIn,
      sessionId: session.SESSION_ID,
    }
  )

  processUserJoinGame.call(this, response)
}

export default {
  requestMethod: joinGame,
  responseHandlers: [{
    triggerAction: 'UserJoinActionResponse',
    processMethod: processAutoUserJoinGame
  }]
}
