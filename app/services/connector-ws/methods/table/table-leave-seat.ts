import { TableConnector } from '../../connector'

function processLeaveSeat(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }
  const handStrength: any = { }
  const freeSeat = { seatId: null, userWasSeated: false, timestamp: 0 }

  gameState.userInGame = false
  gameState.userSeated = false
  gameState.seatId = this.parseInt(source.tableIndex)
  gameState.isSitOut = false
  gameState.isFolded = false
  gameState.userSeatId = null
  // gameState.gamePostBlind = false
  // gameState.showPostBlindCheckbox = false
  gameState.timestamp = null

  freeSeat.seatId = this.parseInt(source.tableIndex)
  freeSeat.userWasSeated = true
  freeSeat.timestamp = source.timestamp

  handStrength.timestamp = source.timestamp

  this.fireDataEvent('table-free-seat', gameState)

  // Animation events
  this.fireAnimationEvent('table-player-hand-strength-hide', handStrength)
  this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
  this.fireAnimationEvent('table-player-image-hide', freeSeat)
  this.fireAnimationEvent('table-player-badge-hide', freeSeat)

  // Hide post blinds
  this.fireAnimationEvent('table-post-blinds-hide', null)

  // Hide advance actions
  this.fireAnimationEvent('table-player-advance-action-hide', null)

  // Hide user actions
  this.fireAnimationEvent('table-player-action-hide', null)

  // Hide reJoin action
  this.fireAnimationEvent('table-rejoin-hide', null)

  // Hide tab cards
  this.fireAnimationEvent('table-player-tab-cards-hide', null)

  // Hide tab indicator
  this.fireAnimationEvent('table-player-tab-indicator-hide', null)

}

function processAutoLeaveSeat(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const gameState: any = { }
  const handStrength: any = { }
  const freeSeat = { seatId: null, userWasSeated: false, timestamp: 0 }

  freeSeat.seatId = this.parseInt(source.tableIndex)
  freeSeat.timestamp = source.timestamp

  gameState.seatId = this.parseInt(source.tableIndex)
  gameState.timestamp = source.timestamp

  handStrength.timestamp = source.timestamp

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.userInGame = false
    gameState.userSeated = false
    gameState.isSitOut = false
    gameState.isFolded = false
    gameState.userSeatId = null
    // gameState.gamePostBlind = false
    // gameState.showPostBlindCheckbox = false

    freeSeat.userWasSeated = true
  }

  // Data event
  this.fireDataEvent('table-free-seat', gameState)

  // Animation events
  this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
  this.fireAnimationEvent('table-player-image-hide', freeSeat)
  this.fireAnimationEvent('table-player-badge-hide', freeSeat)

  if (freeSeat.userWasSeated) {
    this.fireAnimationEvent('table-player-hand-strength-hide', handStrength)

    // Hide post blinds
    this.fireAnimationEvent('table-post-blinds-hide', null)

    // Hide advance actions
    this.fireAnimationEvent('table-player-advance-action-hide', null)

    // Hide user actions
    this.fireAnimationEvent('table-player-action-hide', null)

    // Hide reJoin action
    this.fireAnimationEvent('table-rejoin-hide', null)

    // Hide tab cards
    this.fireAnimationEvent('table-player-tab-cards-hide', null)

    // Hide tab indicator
    this.fireAnimationEvent('table-player-tab-indicator-hide', null)

    if (this.isTourney) {

      // Hide reBuy action
      this.fireAnimationEvent('table-rebuy-hide', null)

      // Hide addOn modal
      this.fireAnimationEvent('table-add-on-modal-hide', null)

      // Hide addOn action
      this.fireAnimationEvent('table-add-on-action-hide', null)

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
