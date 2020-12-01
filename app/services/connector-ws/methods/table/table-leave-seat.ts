import { TableConnector } from '../../connector'

function processLeaveSeat(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }
  const freeSeat = { seatId: null, timestamp: 0 }

  gameState.userInGame = false
  gameState.userSeated = false
  // gameState.userState = null
  gameState.isSitOut = false
  gameState.isFolded = false
  gameState.userSeatId = null
  gameState.gamePostBlind = false
  gameState.showPostBlindCheckbox = false
  gameState.timestamp = source.timestamp

  freeSeat.seatId = this.parseInt(source.tableIndex)
  freeSeat.timestamp = source.timestamp

  this.fireDataEvent('table-free-seat', gameState)

  // Animation event
  this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
  this.fireAnimationEvent('table-player-image-hide', freeSeat)
  this.fireAnimationEvent('table-player-badge-hide', freeSeat)
}

function processAutoLeaveSeat(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const gameState: any = { }
  const freeSeat = { seatId: null, timestamp: 0 }

  freeSeat.seatId = this.parseInt(source.tableIndex)
  freeSeat.timestamp = source.timestamp

  gameState.seatId = this.parseInt(source.tableIndex)

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.userInGame = false
    gameState.userSeated = false
    // gameState.userState = null
    gameState.isSitOut = false
    gameState.isFolded = false
    gameState.userSeatId = null
    gameState.gamePostBlind = false
    gameState.showPostBlindCheckbox = false
    gameState.timestamp = source.timestamp

    // Data events
    this.fireDataEvent('table-free-seat', gameState)
  }

  // Data events
  // this.fireDataEvent('table-free-seat', gameState)

  // Animation events

  this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
  this.fireAnimationEvent('table-player-image-hide', freeSeat)
  this.fireAnimationEvent('table-player-badge-hide', freeSeat)
}

async function leaveSeat(this: TableConnector, seatId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'StandRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      isButtonTrigger: 1,
      tableIndex: seatId,
      sessionId: session.SESSION_ID,
    },
    [{
      triggerAction: 'UserStandActionResponse',
      processMethod: processLeaveSeat
    }]
  )
}

export default {
  requestMethod: leaveSeat,
  responseHandlers: [{
    triggerAction: 'UserStandActionResponse',
    processMethod: processAutoLeaveSeat
  }]
}
