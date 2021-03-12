import { TableConnector } from '../../connector'

function processLeaveSeat(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }
  const handStrength: any = { }
  const userSeatedState: any = { }
  const freeSeat = { seatId: null, userWasSeated: false, timestamp: 0 }
  const hideState = { timestamp: null }

  gameState.userInGame = false
  gameState.userSeated = false
  gameState.seatId = this.parseInt(source.tableIndex)
  gameState.isSitOut = false
  gameState.isFolded = false
  gameState.userSeatId = null
  gameState.timestamp = null

  freeSeat.seatId = this.parseInt(source.tableIndex)
  freeSeat.userWasSeated = true
  freeSeat.timestamp = source.timestamp

  userSeatedState.userSeated = false
  userSeatedState.timestamp = null

  handStrength.timestamp = source.timestamp

  this.fireDataEvent('table-free-seat', gameState)

  // Animation events
  this.fireAnimationEvent('table-player-hand-strength-hide', handStrength)
  this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
  this.fireAnimationEvent('table-player-hide', freeSeat)
  this.fireAnimationEvent('table-spinner-timing-stop', freeSeat)
  this.fireAnimationEvent('table-user-seated', userSeatedState)

  // Hide post blinds
  this.fireAnimationEvent('table-post-blinds-hide', hideState)

  // Hide advance actions
  this.fireAnimationEvent('table-player-advance-action-hide', hideState)

  // Hide user actions
  this.fireAnimationEvent('table-player-action-hide', hideState)

  // Hide reJoin action
  this.fireAnimationEvent('table-rejoin-hide', hideState)

  // Hide tab cards
  this.fireAnimationEvent('table-player-tab-cards-hide', hideState)

  // Hide tab indicator
  this.fireAnimationEvent('table-player-tab-indicator-hide', hideState)

  // Hide extra timer
  this.fireAnimationEvent('table-player-extra-timer-hide', hideState)

  // Hide bounty chips
  if (this.isTourney) {
    this.fireAnimationEvent('table-bounty-hide-chip', freeSeat)
  }

}

function processAutoLeaveSeat(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const gameState: any = { }
  const handStrength: any = { }
  const hideState: any = { }
  const userSeatedState: any = { }
  const freeSeat = { seatId: null, userWasSeated: false, timestamp: 0 }

  freeSeat.seatId = this.parseInt(source.tableIndex)
  freeSeat.timestamp = source.timestamp

  gameState.seatId = this.parseInt(source.tableIndex)
  gameState.timestamp = source.timestamp

  handStrength.timestamp = source.timestamp

  hideState.timestamp = null

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.userInGame = false
    gameState.userSeated = false
    gameState.isSitOut = false
    gameState.isFolded = false
    gameState.userSeatId = null
    // gameState.gamePostBlind = false
    // gameState.showPostBlindCheckbox = false

    freeSeat.userWasSeated = true

    userSeatedState.userSeated = false
    userSeatedState.timestamp = null

    this.fireAnimationEvent('table-user-seated', userSeatedState)
  }

  // Data event
  this.fireDataEvent('table-free-seat', gameState)

  // Animation events
  this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
  // this.fireAnimationEvent('table-player-image-hide', freeSeat)
  this.fireAnimationEvent('table-player-hide', freeSeat)
  this.fireAnimationEvent('table-spinner-timing-stop', freeSeat)

  if (this.isTourney) {
    this.fireAnimationEvent('table-bounty-hide-chip', freeSeat)
  }

  if (freeSeat.userWasSeated) {
    this.fireAnimationEvent('table-player-hand-strength-hide', handStrength)

    // Hide post blinds
    this.fireAnimationEvent('table-post-blinds-hide', hideState)

    // Hide advance actions
    this.fireAnimationEvent('table-player-advance-action-hide', hideState)

    // Hide user actions
    this.fireAnimationEvent('table-player-action-hide', hideState)

    // Hide reJoin action
    this.fireAnimationEvent('table-rejoin-hide', hideState)

    // Hide tab cards
    this.fireAnimationEvent('table-player-tab-cards-hide', hideState)

    // Hide tab indicator
    this.fireAnimationEvent('table-player-tab-indicator-hide', hideState)

    // Hide extra timer
    this.fireAnimationEvent('table-player-extra-timer-hide', hideState)

    if (this.isTourney) {

      // Hide reBuy action
      this.fireAnimationEvent('table-rebuy-hide', hideState)

      // Hide addOn modal
      this.fireAnimationEvent('table-add-on-modal-hide', hideState)

      // Hide addOn action
      this.fireAnimationEvent('table-add-on-action-hide', hideState)

    }
  }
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
