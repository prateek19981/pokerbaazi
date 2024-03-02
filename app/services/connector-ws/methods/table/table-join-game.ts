import { TableConnector } from '../../connector'

function getGameStateInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { userSeatId: null, userSeated: false }

  result.userSeatId = this.parseInt(source.tableIndex)
  result.userSeated = true

  return result
}

function getUserNotesInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  if (source.players) {
    const userInfo: any = Object.values(source.players)
    for (const user of userInfo) {
      result.push({
        userId: this.parseInt(user.userId),
        color: this.decodeBase64(this.parseString(user.color)),
        message: this.decodeBase64(this.parseString(user.message))
      })
    }
  }
  return result
}

function getUserNotes(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {}

  if (source.players) {
    const players: any = Object.values(source.players)
    for (const player of players) {
      result[this.parseInt(player.userId)] = {
        userId: this.parseInt(player.userId),
        color: this.decodeBase64(this.parseString(player.color)),
        message: this.decodeBase64(this.parseString(player.message))
      }
    }
  }
  return result
}

function getJoinSeatInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { joinSeat: { }, timestamp: null }

  const location = source.state && source.state !== 'none'
    ? this.parseString(source.state)
    : ''

  const userNotes = getUserNotesInfo.call(this, response)

  result.joinSeat = {
    seatId: this.parseInt(source.tableIndex),
    state: !this.isTourney ? 'waitingForBlinds' : 'none',
    stake: this.parseFloat(source.tempBetBalance),
    username: this.parseString(source.userName)?.trim() || 'Anon',
    userId: this.parseInt(source.userId),
    avatarId: this.parseInt(source.avatarNumber),
    level: this.parseString(source.tierLevelName),
    location,
    device: this.parseString(source.deviceType),
    cards: [],
    userNotes
  }

  result.timestamp = source.timestamp

  return result
}

function getPostBlindInfo(this: TableConnector, response: any) {
  return { gamePostBlind: true, showPostBlindCheckbox: true, timestamp: null, forceEnable: true }
}

function processUserJoinGame(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const source = response.classObj
  const shiftSeats = { userSeatId: null, timestamp: 0 }
  const gameState: any = { }
  const userSeatedState: any = { }
  const handStrengthMeterState: any = { }

  if (source.tableIndex !== undefined && source.tableIndex !== null && source.tempBetBalance && source.userName && source.userId && this.parseInt(source.userId) === session.USER_ID) {

    const joinSeat = getJoinSeatInfo.call(this, response)
    const postBlinds = getPostBlindInfo.call(this, response)
    const { userSeatId, userSeated } = getGameStateInfo.call(this, response)
    const userNotes = getUserNotes.call(this, response)

    joinSeat.userSeated = userSeated

    gameState.userSeatId = userSeatId
    gameState.userSeated = userSeated

    userSeatedState.userSeated = userSeated

    shiftSeats.userSeatId = this.parseInt(source.tableIndex)
    shiftSeats.timestamp = source.timestamp

    handStrengthMeterState.gameHandId = this.parseInt(source.playGroupId)
    handStrengthMeterState.timestamp = source.timestamp

    this.gameState.setState(gameState)
    this.gameState.updateGameState('table-join-seat', joinSeat)
    this.gameState.updateGameState('table-update-user-notes', { _playerUserNotes: userNotes })

    // Animation events
    this.fireAnimationEvent('table-shift-seats', shiftSeats)
    this.fireAnimationEvent('table-player-show', joinSeat)
    this.fireAnimationEvent('table-user-seated', userSeatedState)
    this.fireAnimationEvent('table-player-hand-strength-meter-show', handStrengthMeterState)
    if (joinSeat.joinSeat) {
      this.fireAnimationEvent('table-get-latest-vpip', { seats: [joinSeat.joinSeat] })
    }

    // Show/Hide post blinds
    if (postBlinds.showPostBlindCheckbox && !this.isTourney) {
      this.fireAnimationEvent('table-post-blinds-show', postBlinds)
    } else {
      this.fireAnimationEvent('table-post-blinds-hide', postBlinds)
    }

  }

}

function processAutoUserJoinGame(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  const shiftSeats = { userSeatId: null, timestamp: 0 }
  const handStrengthMeterState: any = { }

  const joinSeatDetails = getJoinSeatInfo.call(this, response)
  const userNotes = getUserNotes.call(this, response)

  shiftSeats.userSeatId = joinSeatDetails.joinSeat.seatId
  shiftSeats.timestamp = source.timestamp

  handStrengthMeterState.gameHandId = this.parseInt(source.playGroupId)
  handStrengthMeterState.timestamp = source.timestamp

  // Data event
  this.gameState.updateGameState('table-join-seat', joinSeatDetails)
  this.gameState.updateGameState('table-update-user-notes', { _playerUserNotes: userNotes })

  // Animation events
  this.fireAnimationEvent('table-player-show', joinSeatDetails)
  if (joinSeatDetails.joinSeat) {
    this.fireAnimationEvent('table-get-latest-vpip', { seats: [joinSeatDetails.joinSeat] })
  }

  if (this.parseInt(source.userId) === session.USER_ID) {
    const userSeatedState: any = { }

    userSeatedState.userSeated = true
    userSeatedState.timestamp = null

    this.fireAnimationEvent('table-user-seated', userSeatedState)
    this.fireAnimationEvent('table-shift-seats', shiftSeats)
    this.fireAnimationEvent('table-player-hand-strength-meter-show', handStrengthMeterState)
  }
}

async function joinGame(this: TableConnector, seatId, buyInAmount, autoBuyIn) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'JoinTableRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        tempBalance: buyInAmount,
        tableIndex: seatId,
        autoBuyin: autoBuyIn,
        sessionId: session.SESSION_ID,
      },
    )

    processUserJoinGame.call(this, response)
    return true
  } catch (err) {
    // Handle Error
    return false
  }
}

export default {
  requestMethod: joinGame,
  responseHandlers: [{
    triggerAction: 'UserJoinActionResponse',
    processMethod: processAutoUserJoinGame
  }, {
    triggerAction: 'JoinTableResponse',
    processMethod: processUserJoinGame
  }]
}
