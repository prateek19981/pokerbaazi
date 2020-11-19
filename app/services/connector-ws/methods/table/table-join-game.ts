import { TableConnector } from '../../connector'

function getGameStateInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { userSeatId: null, userSeated: false, userState: null, }

  result.userSeatId = this.parseInt(source.tableIndex)
  result.userSeated = true
  result.userState = 'waitForBB'
  // result.ritCheckBox = this.parseBool(source.ritCheckBox)

  return result
}

function getJoinSeatInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { joinSeat: { }, timestamp: 0 }

  result.joinSeat.seatId = this.parseInt(source.tableIndex)
  result.joinSeat.state = 'waitForBB' // FIXME: 'waitForBB' caption only for cash games not for tournaments.
  result.joinSeat.stake = this.parseInt(source.tempBetBalance)
  result.joinSeat.username = this.parseString(source.userName)
  result.joinSeat.userId = this.parseInt(source.userId)
  result.joinSeat.avatarId = this.parseInt(source.avatarNumber)
  result.joinSeat.level = this.parseString(source.tierLevelName)
  result.joinSeat.cards = []
  result.timestamp = source.timestamp

  return result
}

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: true }
  return result
}

function processUserJoinGame(this: TableConnector, response: any) {
  const gameState = { userState: null, userSeatId: null, userSeated: false, timestamp: 0 }
  const uiState = { gamePostBlind: false, showPostBlindCheckbox: false, timestamp: 0 }
  const shiftSeats = { timestamp: 0 }

  const joinSeat = getJoinSeatInfo.call(this, response)
  const { userSeatId, userSeated, userState } = getGameStateInfo.call(this, response)
  const { gamePostBlind, showPostBlindCheckbox } = getPostBlindInfo.call(this, response)

  gameState.userSeatId = userSeatId
  gameState.userSeated = userSeated
  gameState.userState = userState
  gameState.timestamp = response.classObj.timestamp

  uiState.gamePostBlind = gamePostBlind
  uiState.showPostBlindCheckbox = showPostBlindCheckbox
  uiState.timestamp = response.classObj.timestamp

  shiftSeats.timestamp = response.classObj.timestamp

  this.fireEvent('table-game-state', gameState)
  this.fireEvent('table-ui-state', uiState)

  // Animation event

  this.fireEvent('table-shift-seats', shiftSeats)
  this.fireEvent('table-join-seat', joinSeat)

}

function processAutoUserJoinGame(this: TableConnector, response: any) {
  const joinSeat = getJoinSeatInfo.call(this, response)

  this.fireEvent('table-join-seat', joinSeat)
}

async function joinGame(this: TableConnector, seatId, buyInAmount, autoBuyIn) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  // console.log('', JSON.stringify({
  //   roomId: this.roomId,
  //   gameType: this.gameType,
  //   tempBalance: buyInAmount,
  //   tableIndex: seatId,
  //   autoBuyin: autoBuyIn,
  //   sessionId: session.SESSION_ID,
  // }))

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
