import { DummyRoomHandler } from '../../connector'
import { SEAT_REQUEST } from '../dummy-connector-methods'
import { Logger } from '@baazi-games/rn-services-logger'

function getUserStatusInfo(this: DummyRoomHandler, params: any) {
  const result = {
    seatId: null,
    status: 'none',
    gameHandId: null,
    timestamp: 0,
    isFolded: false
  }

  result.seatId = this.parseInt(params.seatId)
  result.status = params.caption === 'Sitout' ? 'sitOut' : this.parseString(params.caption).toLowerCase()
  result.isFolded = result.status === 'fold'
  result.gameHandId = this.parseInt(params.gameHandId)
  result.timestamp = params.timestamp

  return result
}

function getBetChipsInfo(this: DummyRoomHandler, params: any) {
  const result = { betChipsInfo: [], timestamp: 0 }
  const seatId = this.parseInt(params.seatId)
  const amount = this.parseFloat(params.betAmout)
  const balance = this.parseFloat(params.userChips)
  const numOfChips = this.parseFloat(params.numOfChips || 1)

  result.betChipsInfo.push({ seatId, amount, balance, numOfChips })
  result.timestamp = params.timestamp

  return result
}

// function getTotalPotInfo(this: DummyRoomHandler, params: any) {
//
//   const result = { gameTotalPotAmount: 0, timestamp: 0 }
//
//   result.gameTotalPotAmount = this.parseFloat(params.potAmount) // potAmount not available
//   result.timestamp = params.timestamp
//
//   return result
// }
function processUserCallAction(this: DummyRoomHandler, params: any) {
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
  if (this.parseString(params.userName) === this.currentUser) {
    // username to be changed to userId later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
    this.fireAnimationEvent('table-player-advance-action-reset-checkbox', advanceAction)
  }
  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  // this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
}

function processUserAllInAction(this: DummyRoomHandler, params: any) {
  const stopSpinner = { timestamp: 0 }

  const betChips = getBetChipsInfo.call(this, params)
  const userStatus = getUserStatusInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp

  // Data event
  this.gameState.updateGameState('table-bet-chips', betChips)

  // Animation events
  if (this.parseString(params.userName) === this.currentUser) {
    // username to be changed to userId later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }
  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
}

function gameCheckAction(this: DummyRoomHandler, params: any) {
  const stopSpinner = { timestamp: 0 }
  const advanceAction: any = { }

  const userStatus = getUserStatusInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp
  advanceAction.timestamp = params.timestamp

  // Animation events
  if (this.parseString(params.userName) === this.currentUser) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
    this.fireAnimationEvent('table-player-action-hide', stopSpinner)
    this.fireAnimationEvent('table-player-advance-action-reset-checkbox', advanceAction)
  }
  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
}

function gameFoldAction(this: DummyRoomHandler, params: any) {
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
  if (this.parseString(params.userName) === this.currentUser) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
    this.fireAnimationEvent('table-player-action-hide', stopSpinner)
  }

  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)

  if (userStatus.isFolded && this.parseString(params.userName) === this.currentUser) {
    this.fireAnimationEvent('table-deal-cards-dim-cards', foldDetails)
  } else {
    this.fireAnimationEvent('table-deal-cards-remove-cards', foldDetails)
  }

}

function processUserRaiseAction(this: DummyRoomHandler, params: any) {
  const stopSpinner = { timestamp: 0 }

  const betChips = getBetChipsInfo.call(this, params)
  const userStatus = getUserStatusInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp

  // Data events
  this.gameState.updateGameState('table-bet-chips', betChips)

  // Animation events
  if (this.parseString(params.userName) === this.currentUser) {
    // change userid condition later
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }

  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
}

function processUserInuseCaption(this:DummyRoomHandler, params:any) {
  // To update user return chips
  const betChips = getBetChipsInfo.call(this, params)
  this.fireAnimationEvent('table-player-balance', betChips)
}

function processUndoAction(this: DummyRoomHandler, params: any) {
  const { lastAction, seatId, betAmout, previousBetAmount, userChips, _caption } = params
  const status = lastAction.toLowerCase()
  const betChips = { betChipsInfo: [] }
  const amount = this.parseFloat(previousBetAmount)
  const balance = this.parseFloat(userChips) + this.parseFloat(betAmout)

  betChips.betChipsInfo.push({ seatId, amount, balance })

  this.fireAnimationEvent('table-player-status-update-tutorial', { ...params, status, caption: _caption.toLowerCase() })

  this.gameState.updateGameState('table-bet-chips', betChips)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)

  // Animation events
  if (this.parseString(params.userName) === this.currentUser) {
    // username to be changed to userId later
    this.fireAnimationEvent('table-player-tab-timer-hide', params)
    this.fireAnimationEvent('table-player-advance-action-reset-checkbox', params)
  }
  this.fireAnimationEvent('table-spinner-timing-hide', params)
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
  Undo: processUndoAction
}

async function processSeatAction(this: DummyRoomHandler, params: any) {
  try {
    ACTION_TO_PERFORM[params.caption] && ACTION_TO_PERFORM[params.caption].call(this, params)
  } catch (err) {
    Logger.error('Seat action error', err)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: SEAT_REQUEST,
      processMethod: processSeatAction,
    },
  ],
}
