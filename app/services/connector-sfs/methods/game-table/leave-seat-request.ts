import * as SFS2X from 'sfs2x-api'
import { LEAVE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function leaveSeatRequest(this:RoomHandler) {
  try {
    const roomObject = this.sfs.getRoomByName(this.room._name)
    this.sfs.send(new SFS2X.ExtensionRequest(LEAVE_SEAT_REQUEST, null, roomObject))
  } catch (err) {
    console.error(err)
  }
}

async function processLeaveSeat(this:RoomHandler, response) {
  const gameState: any = { }
  const handStrength: any = { }
  const hideState: any = { }
  const userSeatedState: any = { }
  const freeSeat = { seatId: null, gameHandId: null, userWasSeated: false, timestamp: 0 }

  freeSeat.seatId = this.parseInt(response.seatId) - 1
  freeSeat.timestamp = response.timestamp

  gameState.seatId = this.parseInt(response.seatId) - 1
  gameState.timestamp = response.timestamp

  handStrength.timestamp = response.timestamp

  hideState.timestamp = null

  // if (this.parseInt(response.userId) === session.USER_ID) {
  //   gameState.userInGame = false
  //   gameState.userSeated = false
  //   gameState.isSitOut = false
  //   gameState.isFolded = false
  //   gameState.userSeatId = null
  //   // gameState.gamePostBlind = false
  //   // gameState.showPostBlindCheckbox = false
  //
  //   freeSeat.userWasSeated = true
  //   freeSeat.gameHandId = this.parseInt(response.playGroupId)
  //
  //   userSeatedState.userSeated = false
  //   userSeatedState.timestamp = null
  //
  //   this.fireAnimationEvent('table-user-seated', userSeatedState)
  // }

  // Data event
  this.fireDataEvent('table-free-seat', gameState)

  // Animation events
  this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
  this.fireAnimationEvent('table-player-hide', freeSeat)
  this.fireAnimationEvent('table-spinner-timing-stop', freeSeat)

  // if (this.isTourney) {
  //   this.fireAnimationEvent('table-bounty-hide-chip', freeSeat)
  // }

  if (freeSeat.userWasSeated) {
    this.fireAnimationEvent('table-player-hand-strength-hide', handStrength)
    this.fireAnimationEvent('table-post-blinds-hide', hideState)
    this.fireAnimationEvent('table-player-advance-action-hide', hideState)
    this.fireAnimationEvent('table-player-action-hide', hideState)
    this.fireAnimationEvent('table-zoom-game-advance-action-hide', hideState)
    this.fireAnimationEvent('table-rejoin-hide', hideState)
    this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
    this.fireAnimationEvent('table-player-tab-timer-hide', hideState)
    this.fireAnimationEvent('table-player-extra-timer-hide', hideState)
    this.fireAnimationEvent('table-player-hand-strength-meter-hide', hideState)

    // if (this.isTourney) {
    //   this.fireAnimationEvent('table-rebuy-hide', hideState)
    //   this.fireAnimationEvent('table-add-on-modal-hide', hideState)
    //   this.fireAnimationEvent('table-add-on-action-hide', hideState)
    // }
  }

}

export default {
  requestMethod: leaveSeatRequest,
  responseHandlers: [{
    triggerAction: LEAVE_SEAT_REQUEST,
    processMethod: processLeaveSeat
  }]
}
