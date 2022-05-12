import { RoomHandler } from '../../connector'
import { SEAT_REQUEST, USER_ACTION_REQUEST } from '../sfs-connector-methods'
import { ACTION_ID } from '../../constants'
import { Logger } from '@baazi-games/rn-services-logger'
import { sfsLoginDetails } from '../../sfs-login-details'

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

  const userStatus = getUserStatusInfo.call(this, params)
  const betChips = getBetChipsInfo.call(this, params)
  // const totalPot = getTotalPotInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp

  // Data events
  this.fireDataEvent('table-bet-chips', betChips)
  // this.fireDataEvent('table-update-pot', totalPot)

  // Animation events
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    // username to be changed to userId later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }
  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  // this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
}

function processUserAllInAction(this: RoomHandler, params: any) {
  const stopSpinner = { timestamp: 0 }

  const betChips = getBetChipsInfo.call(this, params)
  const userStatus = getUserStatusInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp

  // Data events
  this.fireDataEvent('table-bet-chips', betChips)

  // Animation events
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    // username to be changed to userId later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }
  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
}

function gameCheckAction(this: RoomHandler, params: any) {
  const stopSpinner = { timestamp: 0 }

  const userStatus = getUserStatusInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp

  // Animation events
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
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
  this.fireDataEvent('table-player-fold-action', userStatus)

  // Animation events
  if (this.parseString(params.userName) === sfsLoginDetails.username) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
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
  this.fireDataEvent('table-bet-chips', betChips)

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

// function processUserSitoutAction(this:RoomHandler, params:any) {
//   const userStatus = getUserStatusInfo.call(this, params)
//
//   if (this.parseString(params.userName) === sfsLoginDetails.username) {
//     // change userid condition later
//     const reJoin = { isAutoSitout: false }
//     if (this.parseFloat(params.userChips) === 0) {
//       reJoin.isAutoSitout = true
//       this.fireDataEvent('table-update-auto-sitout-status', reJoin)
//       const gameState: any = { }
//       gameState.gameTableMessagesDetails = {
//         id: 299,
//         message: 'You need to add more chips to the table in order to continue.',
//         timestamp: null
//       }
//       gameState.gameHandId = this.parseInt(this.gameHandId)
//
//       // Show no balance message
//       this.fireAnimationEvent('table-common-message-show', gameState)
//       this.setBustOutShown(true)
//     }
//     this.fireAnimationEvent('table-rejoin-show', reJoin)
//   }
//
//   this.fireAnimationEvent('table-player-status', userStatus)
//
// }

const ACTION_TO_PERFORM = {
  Call: processUserCallAction,
  AllIn: processUserAllInAction,
  Check: gameCheckAction,
  Fold: gameFoldAction,
  Raise: processUserRaiseAction,
  SB: processUserCallAction,
  BB: processUserCallAction,
  // Sitout: processUserSitoutAction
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
