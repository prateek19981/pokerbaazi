import { RoomHandler } from '../../connector'
import { ACTION_ID } from '../../constants'
import { TABLE_EVENT } from '../sfs-connector-methods'
import { Logger } from '@baazi-games/rn-services-logger'
import { FLOP_STATE } from '@constants'

function getTimerName(this: RoomHandler, response: any) {
  if (response.timerName === 'extraTimer') {
    return 'extraTime'
  } else if (response.timerName === 'disconnectionTimer') {
    return 'disconnectedTime'
  } else {
    return 'turnTime'
  }
}

function getStatusName(this: RoomHandler, response: any) {
  if (response.timerName === 'extraTimer') {
    return 'extraTime'
  } else if (response.timerName === 'disconnectionTimer') {
    return 'disconnectedTime'
  } else {
    return 'none'
  }
}

function getCurrentUserSeatId(this: RoomHandler, response: any) {
  const user = this.userList.find((_user) => _user.username === response.whoseTurn)
  return user?.seatId ?? -1
}

function getTurnInfo(this: RoomHandler, response: any) {
  if (response.userTurnOptions) {
    const result: any = {
      callAmount: null,
      fold: false,
      check: false,
      timestamp: null,
      allIn: null,
      roundMaxBet: 0,
      totalPotAmount: 0,
      raiseMax: 0,
      raiseMin: 0,
      isPotOpen: false,
      gameBigBlind: 0,
      userBalance: 0
    }
    const actionList = response.userTurnOptions
    result.callAmount = this.parseFloat(actionList[ACTION_ID.Call])
    result.fold = actionList[ACTION_ID.Fold] === null
    result.check = actionList[ACTION_ID.Check] === null
    result.allIn = actionList[ACTION_ID.AllIn] === null

    if (actionList[ACTION_ID.Raise]) {
      const raiseAmount = actionList[ACTION_ID.Raise]
      result.raiseMin = this.parseFloat(raiseAmount[0])
      result.raiseMax = this.parseFloat(raiseAmount[1], raiseAmount[0])
    }

    result.roundMaxBet = this.parseFloat(response.roundMaxBet)
    result.totalPotAmount = this.parseFloat(response.totalPot)
    result.gameBigBlind = this.roomProperties.bigBlind
    result.isPotOpen = !!result.callAmount || this.parseBool(response.preFlopState) || this.gameState.flopState === FLOP_STATE.PRE_FLOP
    result.userBalance = this.gameState.currentUser?.stake || 0
    result.timestamp = response.timestamp
    return result
  }

  return null
}

function getSpinnerInfo(this: RoomHandler, response: any) {
  const result = {
    spinnerInfo: {
      timerName: null,
      timerTime: null,
      turnSeatId: null,
      preflopExtraTime: null,
      availableExtraTime: null,
      flipUser: true
    },
    gameHandId: null,
    timestamp: 0,
  }
  const seatId = getCurrentUserSeatId.call(this, response)

  result.spinnerInfo.timerName = getTimerName.call(this, response)
  result.spinnerInfo.timerTime = this.parseInt(response.turnTime)
  result.spinnerInfo.turnSeatId = this.parseInt(seatId)
  result.spinnerInfo.preflopExtraTime = this.parseInt(response.extraTimePreflop)
  result.spinnerInfo.availableExtraTime = this.parseInt(response.extraTurnTime)

  result.gameHandId = this.parseInt(response.gameHandId)
  result.timestamp = response.timestamp

  return result
}

function getUserStatusInfo(this: RoomHandler, response: any) {
  const result = {
    seatId: null,
    status: 'none',
    timestamp: 0,
  }
  const seatId = getCurrentUserSeatId.call(this, response)

  result.seatId = this.parseInt(seatId) // to be changed
  result.status = getStatusName.call(this, response)
  result.timestamp = response.timestamp

  return result
}

async function processUserTurn(this: RoomHandler, response: any) {
  try {
    const hideState = { timestamp: null }
    // Exception: This is the exception where we have a condition to limit number of TimeRemainResponse from the server.
    const gameState: any = {}
    const gameSpinner = getSpinnerInfo.call(this, response)
    const userStatus = getUserStatusInfo.call(this, response)
    const seatId = getCurrentUserSeatId.call(this, response)
    const isCurrentUserTurn = this.parseBool(response.userTurnOptions)
    const userTurnOptions = isCurrentUserTurn ? getTurnInfo.call(this, response) : null

    gameSpinner.isExtraTimer = isCurrentUserTurn && gameSpinner.spinnerInfo.timerName === 'extraTime'
    gameSpinner.preflopExtraTimeEnabled = response.extraTimerEnabled

    gameState.turnSeatId = this.parseInt(seatId)
    gameState.timestamp = null
    // Data event
    this.gameState.setState(gameState)

    // Show/Hide user actions
    if (userTurnOptions) {
      userTurnOptions.userStatus = userStatus.status
      this.fireAnimationEvent('table-player-advance-action-hide', hideState)
      this.fireAnimationEvent('table-player-action-show', userTurnOptions)
      this.fireAnimationEvent('table-player-tab-timer-show', hideState)

      const showPreflopTimer = isCurrentUserTurn && !gameSpinner.isExtraTimer && gameSpinner.spinnerInfo.preflopExtraTime
      if (showPreflopTimer) this.fireAnimationEvent('table-preflop-extra-timer-show', gameSpinner)
    } else {
      this.fireAnimationEvent('table-player-tab-timer-hide', hideState)
      this.fireAnimationEvent('table-player-action-hide', hideState)
    }
    // Animation events
    this.fireAnimationEvent('table-spinner-timing-show', gameSpinner)

    if (userStatus.status !== 'none') {
      this.fireAnimationEvent('table-player-status', userStatus)
    }
  } catch (err) {
    Logger.error('Error in user turn', err)
  }
}

async function preflopExtraTimeRequest(this: RoomHandler) {
  this.sendExtensionRequest(TABLE_EVENT.EXTRA_TIME_PREFLOP, null, this.room)
}

export default {
  requestMethod: preflopExtraTimeRequest,
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.USER_TURN,
      processMethod: processUserTurn,
    },
  ],
}
