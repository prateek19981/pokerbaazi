import { RoomHandler } from '../../connector'
import { SEAT_REQUEST, USER_ACTION_REQUEST } from '../sfs-connector-methods'
import { ACTION_ID } from '../../constants'
import { Logger } from '@baazi-games/rn-services-logger'
import { sfsLoginDetails } from '../../sfs-login-details'

function updateUserSeatInfo(this:RoomHandler, params:any) {
  const findUserIndex = this.userList.findIndex((user) => user.username === params.userName)
  if (findUserIndex > -1) {
    this.userList[findUserIndex] = {
      ...this.userList[findUserIndex],
      state: params.caption === 'Sitout' ? 'sitOut' : this.parseString(params.caption).toLowerCase(),
      stake: params.userChips,
    }
  }
}

function callUserAction(this: RoomHandler, id, potValue?) {
  const params = {
    userAction: id,
    betAmount: id === ACTION_ID.Raise ? potValue || 0 : 0,
  }
  if (this.roomProperties?.gameType === 'Zoom' && id === ACTION_ID.Fold) {
    this.fireAnimationEvent('table-player-zoom-fold', {})
  }
  this.sendExtensionRequest(USER_ACTION_REQUEST, params, this.room)
}

function getUserStatusInfo(this: RoomHandler, params: any) {
  const result = {
    seatId: null,
    status: 'none',
    gameHandId: null,
    timestamp: 0,
    isFolded: false
  }

  result.seatId = this.parseInt(params.seatId) - 1
  result.status = params.caption === 'Sitout' ? 'sitOut' : this.parseString(params.caption).toLowerCase()
  result.isFolded = result.status === 'fold'
  result.gameHandId = this.parseInt(params.gameHandId)
  result.timestamp = params.timestamp

  updateUserSeatInfo.call(this, params)

  return result
}

function getBetChipsInfo(this: RoomHandler, params: any) {
  const result = { betChipsInfo: [], timestamp: 0 }

  const seatId = this.parseInt(params.seatId) - 1
  const amount = this.parseFloat(params.betAmout)
  const balance = this.parseFloat(params.userChips)

  result.betChipsInfo.push({ seatId, amount, balance })
  result.timestamp = params.timestamp

  return result
}

function getUserStateInfo(this:RoomHandler, params:any) {
  const user = this.userList.find(user => user.seatId === (params.seatId - 1))
  if (user?.state === 'sitOut') {
    const currentUser = !!user && user.username === sfsLoginDetails.username
    return {
      seatId: this.parseInt(params.seatId) - 1,
      status: 'waitingForBlinds',
      gameHandId: this.parseInt(this.gameHandId),
      timestamp: params.timestamp,
      currentUser,
    }
  }
  return null
}

// function getTotalPotInfo(this: RoomHandler, params: any) {
//
//   const result = { gameTotalPotAmount: 0, timestamp: 0 }
//
//   result.gameTotalPotAmount = this.parseFloat(params.potAmount) // potAmount not available
//   result.timestamp = params.timestamp
//
//   return result
// }
function processUserCallAction(this: RoomHandler, params: any) {
  const stopSpinner = { timestamp: 0 }
  const advanceAction: any = { }

  const userStatus = getUserStatusInfo.call(this, params)
  const betChips = getBetChipsInfo.call(this, params)
  // const totalPot = getTotalPotInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp
  advanceAction.timestamp = params.timestamp

  // Data events
  this.gameState.updateGameState('table-bet-chips', betChips)
  // this.gameState.setState(('table-update-pot', totalPot)

  // Animation events
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    // username to be changed to userId later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
    this.fireAnimationEvent('table-player-advance-action-reset-checkbox', advanceAction)
    if (['SB', 'BB'].includes(this.parseString(params.caption))) {
      const result = { gamePostBlind: false, showPostBlindCheckbox: false, timestamp: params.timestamp }
      this.fireAnimationEvent('table-post-blinds-hide', result)
    }
  }

  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  // this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
}

function processUserAllInAction(this: RoomHandler, params: any) {
  const stopSpinner = { timestamp: 0 }
  const advanceAction: any = { }

  const betChips = getBetChipsInfo.call(this, params)
  const userStatus = getUserStatusInfo.call(this, params)
  advanceAction.timestamp = params.timestamp

  stopSpinner.timestamp = params.timestamp
  // Data events
  this.gameState.updateGameState('table-bet-chips', betChips)

  // Animation events
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    // username to be changed to userId later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
    this.fireAnimationEvent('table-player-advance-action-hide', advanceAction)
  }
  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
}

function gameCheckAction(this: RoomHandler, params: any) {
  const stopSpinner = { timestamp: 0 }
  const advanceAction: any = { }

  const userStatus = getUserStatusInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp
  advanceAction.timestamp = params.timestamp

  // Animation events
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
    this.fireAnimationEvent('table-player-action-hide', stopSpinner)
    this.fireAnimationEvent('table-player-advance-action-reset-checkbox', advanceAction)
  }
  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
}

function gameFoldAction(this: RoomHandler, params: any) {
  const stopSpinner = { gameHandId: null, timestamp: 0 }
  const foldDetails = { seatId: null, timestamp: 0 }

  const userStatus = getUserStatusInfo.call(this, params)

  foldDetails.seatId = userStatus.seatId
  foldDetails.timestamp = params.timestamp

  stopSpinner.gameHandId = this.parseInt(params.gameHandId)
  stopSpinner.timestamp = params.timestamp

  // Data event
  this.gameState.setState(userStatus)

  // Animation events
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
    this.fireAnimationEvent('table-player-action-hide', stopSpinner)
    this.fireAnimationEvent('table-player-advance-action-hide', stopSpinner)
  }

  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)

  if (userStatus.isFolded && this.parseString(params.userName) === sfsLoginDetails.username) {
    this.fireAnimationEvent('table-deal-cards-dim-cards', foldDetails)
  } else {
    this.fireAnimationEvent('table-deal-cards-remove-cards', foldDetails)
  }

}

function processUserRaiseAction(this: RoomHandler, params: any) {
  const stopSpinner = { timestamp: 0 }

  const betChips = getBetChipsInfo.call(this, params)
  const userStatus = getUserStatusInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp

  // Data events
  this.gameState.updateGameState('table-bet-chips', betChips)

  // Animation events
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }

  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
}

function processUserInuseCaption(this:RoomHandler, params:any) {
  // To update user return chips
  const betChips = getBetChipsInfo.call(this, params)
  const userState = getUserStateInfo.call(this, params)
  const reJoinHideState = { timestamp: null }
  this.fireAnimationEvent('table-player-balance', betChips)
  if (userState) {
    this.fireAnimationEvent('table-player-status', userState)
    if (userState.currentUser) {
      this.fireAnimationEvent('table-rejoin-hide', reJoinHideState)
    }

  }
}

function processUserAutoBB(this: RoomHandler, params:any) {
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    const result = { gamePostBlind: false, showPostBlindCheckbox: false, timestamp: params.timestamp }
    this.fireAnimationEvent('table-post-blinds-hide', result)
  }
}

const ACTION_TO_PERFORM = {
  Call: processUserCallAction,
  AllIn: processUserAllInAction,
  Check: gameCheckAction,
  Fold: gameFoldAction,
  Raise: processUserRaiseAction,
  SB: processUserCallAction,
  BB: processUserCallAction,
  Straddle: processUserCallAction,
  Inuse: processUserInuseCaption,
  AutoBB: processUserAutoBB
}

async function processSeatAction(this: RoomHandler, params: any) {
  try {
    ACTION_TO_PERFORM[params.caption] && ACTION_TO_PERFORM[params.caption].call(this, params)
  } catch (err) {
    Logger.error('Seat action error', err)
  }
}

export default {
  requestMethod: callUserAction,
  responseHandlers: [
    {
      triggerAction: SEAT_REQUEST,
      processMethod: processSeatAction,
    },
  ],
}
