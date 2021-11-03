import { RoomHandler } from '../../connector'
import { SEAT_INFO_REQUEST } from '../sfs-connector-methods'
import * as SFS2X from 'sfs2x-api'
import * as CONSTANTS from '../../../../services/connector-sfs/methods/sfs-connector-methods'
import { ACTION_ID } from '../../constants'

const ACTION_TO_PERFORM = {
  Call: processUserCallAction,
  AllIn: processUserAllInAction,
  Check: gameCheckAction,
  Fold: gameFoldAction,
  Raise: processUserRaiseAction
}

function callUserAction(this: RoomHandler, id, potValue?) {
  const data = new SFS2X.SFSObject()
  const params = JSON.stringify({
    userAction: id,
    betAmout: id === ACTION_ID['Raise'] ? potValue || 0 : 0,
  })
  data.putUtfString('data', params)
  this.sfs.send(new SFS2X.ExtensionRequest(CONSTANTS.USER_ACTION_REQUEST, data, this.sfs.lastJoinedRoom))
}

function getUserStatusInfo(this: RoomHandler, response: any) {
  const source = response
  const result = {
    seatId: null,
    status: 'none',
    gameHandId: null,
    timestamp: 0,
  }

  result.seatId = this.parseInt(source.seatId)
  result.status = this.parseString(source.caption).toLowerCase()
  result.gameHandId = this.parseInt(source.gameHandId)
  result.timestamp = source.timestamp

  return result
}

function getBetChipsInfo(this: RoomHandler, response: any) {
  const source = response
  const result = { betChipsInfo: [], timestamp: 0 }

  const seatId = this.parseInt(source.seatid)
  const amount = this.parseFloat(source.betAmount)
  const balance = this.parseFloat(source.userChips)

  result.betChipsInfo.push({ seatId, amount, balance })
  result.timestamp = source.timestamp

  return result
}

function getTotalPotInfo(this: RoomHandler, response: any) {
  const source = response
  const result = { gameTotalPotAmount: 0, timestamp: 0 }

  result.gameTotalPotAmount = this.parseFloat(source.potAmount) // potAmount not available
  result.timestamp = source.timestamp

  return result
}
function processUserCallAction(handler: RoomHandler, response: any) {
  const source = response
  const stopSpinner = { timestamp: 0 }

  const userStatus = getUserStatusInfo.call(handler, response)
  const betChips = getBetChipsInfo.call(handler, response)
  const totalPot = getTotalPotInfo.call(handler, response)

  stopSpinner.timestamp = source.timestamp

  // Data events
  handler.fireDataEvent('table-bet-chips', betChips)
  handler.fireDataEvent('table-update-pot', totalPot)

  // Animation events
  if (handler.parseInt(source.userName) === handler.sfs.username) {
    // username to be changed to userId later
    handler.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }
  handler.fireAnimationEvent('table-player-status', userStatus)
  handler.fireAnimationEvent('table-player-balance', betChips)
  handler.fireAnimationEvent('table-move-chips-bet-chips', betChips)
  handler.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  handler.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
}

function processUserAllInAction(handler: RoomHandler, response: any) {
  const source = response.classObj
  const stopSpinner = { timestamp: 0 }

  const betChips = getBetChipsInfo.call(handler, response)
  const userStatus = getUserStatusInfo.call(handler, response)
  const totalPot = getTotalPotInfo.call(handler, response)

  stopSpinner.timestamp = source.timestamp

  // Data events
  handler.fireDataEvent('table-bet-chips', betChips)
  handler.fireDataEvent('table-update-pot', totalPot)

  // Animation events
  if (handler.parseInt(source.userName) === handler.sfs.username) {
    // username to be changed to userId later
    handler.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }
  handler.fireAnimationEvent('table-player-status', userStatus)
  handler.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  handler.fireAnimationEvent('table-player-balance', betChips)
  handler.fireAnimationEvent('table-move-chips-bet-chips', betChips)
  handler.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
}

function gameCheckAction(handler: RoomHandler, response: any) {
  const source = response
  const stopSpinner = { timestamp: 0 }

  const userStatus = getUserStatusInfo.call(handler, response)

  stopSpinner.timestamp = source.timestamp

  // Animation events
  if (handler.parseInt(source.userId) === handler.sfs.USER_ID) {
    // change userid condition later
    handler.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }
  handler.fireAnimationEvent('table-player-status', userStatus)
  handler.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
}

function gameFoldAction(handler: RoomHandler, response: any) {
  const source = response
  const stopSpinner = { gameHandId: null, timestamp: 0 }
  const foldDetails = { seatId: null, timestamp: 0 }

  const userStatus = getUserStatusInfo.call(handler, response)

  foldDetails.seatId = userStatus.seatId
  foldDetails.timestamp = source.timestamp

  stopSpinner.gameHandId = handler.parseInt(source.gameHandId)
  stopSpinner.timestamp = source.timestamp

  // Data event
  handler.fireDataEvent('table-player-fold-action', userStatus)

  // Animation events
  if (handler.parseInt(source.userId) === handler.sfs.USER_ID) {
    // change userid condition later
    handler.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }

  handler.fireAnimationEvent('table-player-status', userStatus)
  handler.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)

  if (userStatus.isFolded) {
    handler.fireAnimationEvent('table-deal-cards-dim-cards', foldDetails)
  } else {
    handler.fireAnimationEvent('table-deal-cards-remove-cards', foldDetails)
  }
}

function processUserRaiseAction(handler: RoomHandler, response: any) {
  const source = response.classObj
  const stopSpinner = { timestamp: 0 }

  const betChips = getBetChipsInfo.call(handler, response)
  const userStatus = getUserStatusInfo.call(handler, response)
  const totalPot = getTotalPotInfo.call(handler, response)

  stopSpinner.timestamp = source.timestamp

  // Data events
  handler.fireDataEvent('table-bet-chips', betChips)
  handler.fireDataEvent('table-update-pot', totalPot)

  // Animation events
  if (handler.parseInt(source.userId) === handler.sfs.USER_ID) {
    // change userid condition later
    handler.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }

  handler.fireAnimationEvent('table-player-status', userStatus)
  handler.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  handler.fireAnimationEvent('table-player-balance', betChips)
  handler.fireAnimationEvent('table-move-chips-bet-chips', betChips)
  handler.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
}

async function processSeatAction(this: RoomHandler, response: any) {
  ACTION_TO_PERFORM[response.caption](this, response)
}

export default {
  requestHandler: callUserAction,
  responseHandler: [
    {
      triggerAction: SEAT_INFO_REQUEST,
      processMethod: processSeatAction,
    },
  ],
}
