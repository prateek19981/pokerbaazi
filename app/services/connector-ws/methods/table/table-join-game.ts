import { TableConnector } from '../../connector'

function getGameStateInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { userSeatId: null, userSeated: false, userState: null, }

  result.userSeatId = this.parseInt(source.tableIndex)
  result.userSeated = true
  // result.userState = !this.isTourney ? 'waitingForBlinds' : 'none'
  // result.ritCheckBox = this.parseBool(source.ritCheckBox)

  return result
}

function getJoinSeatInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { joinSeat: { }, userSeated: false, timestamp: 0 }

  result.joinSeat = {
    seatId: this.parseInt(source.tableIndex),
    state: !this.isTourney ? 'waitingForBlinds' : 'none',
    stake: this.parseFloat(source.tempBetBalance),
    username: this.parseString(source.userName),
    userId: this.parseInt(source.userId),
    avatarId: this.parseInt(source.avatarNumber),
    level: this.parseString(source.tierLevelName),
    cards: [],
  }

  result.timestamp = source.timestamp

  return result
}

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: true }

  // if (!source.playAllowed) {
  //   result.showPostBlindCheckbox = true
  // }

  return result
}

function processUserJoinGame(this: TableConnector, response: any) {
  const source = response.classObj
  const shiftSeats = { timestamp: 0 }
  const gameState: any = { }

  if (source.tableIndex !== undefined && source.tableIndex !== null && source.tempBetBalance && source.userName && source.userId) {

    const joinSeatDetails = getJoinSeatInfo.call(this, response)
    const { userSeatId, userSeated } = getGameStateInfo.call(this, response)
    const { gamePostBlind, showPostBlindCheckbox } = getPostBlindInfo.call(this, response)

    joinSeatDetails.userSeated = userSeated

    gameState.userSeatId = userSeatId
    gameState.userSeated = userSeated
    // gameState.userState = userState
    gameState.gamePostBlind = gamePostBlind
    gameState.showPostBlindCheckbox = showPostBlindCheckbox
    gameState.timestamp = response.classObj.timestamp

    shiftSeats.timestamp = response.classObj.timestamp

    this.fireDataEvent('table-state-update', gameState)
    this.fireDataEvent('table-join-seat', joinSeatDetails)

    // Animation events

    this.fireAnimationEvent('table-shift-seats', shiftSeats)
    this.fireAnimationEvent('table-player-image-show', joinSeatDetails)
    this.fireAnimationEvent('table-player-badge-show', joinSeatDetails)

  }

}

function processAutoUserJoinGame(this: TableConnector, response: any) {
  const joinSeat = getJoinSeatInfo.call(this, response)

  // Data event

  this.fireDataEvent('table-join-seat', joinSeat)

  // Animation events

  this.fireAnimationEvent('table-player-image-show', joinSeat)
  this.fireAnimationEvent('table-player-badge-show', joinSeat)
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
      sessionId: session.SESSION_ID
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
