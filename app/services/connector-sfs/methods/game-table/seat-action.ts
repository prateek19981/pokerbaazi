import { RoomHandler } from '../../connector'
import { SEAT_REQUEST } from '../sfs-connector-methods'
import * as SFS2X from 'sfs2x-api'
import * as CONSTANTS from '../../../../services/connector-sfs/methods/sfs-connector-methods'
import { ACTION_ID } from '../../constants'

function callUserAction(this: RoomHandler, id, potValue?) {
  const roomObject = this.sfs.getRoomByName(this.room._name)

  const data = new SFS2X.SFSObject()
  const params = JSON.stringify({
    userAction: id,
    betAmout: id === ACTION_ID['Raise'] ? potValue || 0 : 0,
  })
  data.putUtfString('data', params)
  this.sfs.send(new SFS2X.ExtensionRequest(CONSTANTS.USER_ACTION_REQUEST, data, roomObject))
}

function getUserStatusInfo(this: RoomHandler, params: any) {
  const result = {
    seatId: null,
    status: 'none',
    gameHandId: null,
    timestamp: 0,
  }

  result.seatId = this.parseInt(params.seatId) - 1
  result.status = this.parseString(params.caption).toLowerCase()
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
  if (this.parseInt(params.userName) === this.sfs.mySelf._name) {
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
  if (this.parseInt(params.userName) === this.sfs.username) {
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
  if (this.parseInt(params.userName) === this.sfs.mySelf._name) {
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
  if (this.parseInt(params.userName) === this.sfs.mySelf._name) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }

  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)

  if (userStatus.isFolded) {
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
  if (this.parseInt(params.userName) === this.sfs.mySelf._name) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }

  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
}

const ACTION_TO_PERFORM = {
  Call: processUserCallAction,
  AllIn: processUserAllInAction,
  Check: gameCheckAction,
  Fold: gameFoldAction,
  Raise: processUserRaiseAction,
  SB: processUserCallAction,
  BB: processUserCallAction,
}

async function processSeatAction(this: RoomHandler, params: any) {
  try {
    console.log('processSeatAction', params)
    ACTION_TO_PERFORM[params.caption](this, params)
  } catch (err) {
    console.error('Seat action error', err)
  }
}

export default {
  requestHandler: callUserAction,
  responseHandler: [
    {
      triggerAction: SEAT_REQUEST,
      processMethod: processSeatAction,
    },
  ],
}
