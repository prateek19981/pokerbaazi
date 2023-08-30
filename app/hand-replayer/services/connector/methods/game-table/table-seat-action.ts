import { Logger } from '../../../../utils'
import { Connector } from '../../connector'
import { SEAT_REQUEST } from '../connector-methods'

function getUserStatusInfo(this: Connector, params: any) {
  const result: any = {
    seatId: null,
    status: 'none',
    gameHandId: null,
    timestamp: 0,
    isFolded: false,
  }

  result.seatId = this.parseInt(params.seatId)
  result.status = params.caption === 'Sitout' ? 'sitOut' : this.parseString(params.caption).toLowerCase()
  result.isFolded = result.status === 'fold'
  result.gameHandId = this.parseInt(params.gameHandId)
  result.timestamp = params.timestamp

  return result
}

function getBetChipsInfo(this: Connector, params: any) {
  const result: any = { betChipsInfo: [], timestamp: 0 }

  const seatId = this.parseInt(params.seatId)
  const amount = this.parseFloat(params.betAmout)
  const balance = this.parseFloat(params.userChips)

  result.betChipsInfo.push({ seatId, amount, balance })
  result.timestamp = params.timestamp

  return result
}

function processUserCallAction(this: Connector, params: any, animate: boolean) {
  const userStatus = getUserStatusInfo.call(this, params)
  const betChips = getBetChipsInfo.call(this, params)
  // const totalPot = getTotalPotInfo.call(this, params)

  // Data events
  this.gameState.updateGameState('table-bet-chips', betChips)

  this.fireAnimationEvent('table-player-status', userStatus, animate)
  this.fireAnimationEvent('table-player-balance', betChips, animate)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips, animate)
}

function gameCheckAction(this: Connector, params: any, animate: boolean) {
  const stopSpinner = { timestamp: 0 }
  const advanceAction: any = {}

  const userStatus = getUserStatusInfo.call(this, params)

  stopSpinner.timestamp = params.timestamp
  advanceAction.timestamp = params.timestamp

  this.fireAnimationEvent('table-player-status', userStatus, animate)
}

function gameFoldAction(this: Connector, params: any, animate: boolean) {
  const foldDetails = { seatId: null, timestamp: 0 }

  const userStatus = getUserStatusInfo.call(this, params)

  foldDetails.seatId = userStatus.seatId
  foldDetails.timestamp = params.timestamp

  // Data event
  this.gameState.setState(userStatus)

  this.fireAnimationEvent('table-player-status', userStatus, animate)

  if (userStatus.isFolded && this.parseString(params.userName) === this.currentUser) {
    this.fireAnimationEvent('table-deal-cards-dim-cards', foldDetails, animate)
  } else {
    this.fireAnimationEvent('table-deal-cards-remove-cards', foldDetails, animate)
  }
}

function processUserInuseCaption(this: Connector, params: any, animate: boolean) {
  // To update user return chips
  const betChips = getBetChipsInfo.call(this, params)
  this.fireAnimationEvent('table-player-balance', betChips, animate)
}

const ACTION_TO_PERFORM: any = {
  Call: processUserCallAction,
  AllIn: processUserCallAction,
  Check: gameCheckAction,
  Fold: gameFoldAction,
  Raise: processUserCallAction,
  SB: processUserCallAction,
  BB: processUserCallAction,
  Straddle: processUserCallAction,
  Inuse: processUserInuseCaption,
  Reset: processUserCallAction,
  PostBB: processUserCallAction
}

async function processSeatAction(this: Connector, params: any, animate: boolean) {
  try {
    ACTION_TO_PERFORM[params.caption] && ACTION_TO_PERFORM[params.caption].call(this, params, animate)
  } catch (err) {
    Logger.error('Seat action error', err)
  }
}

const seatAction = {
  responseHandlers: [
    {
      triggerAction: SEAT_REQUEST,
      processMethod: processSeatAction,
    },
  ],
}

export default seatAction
