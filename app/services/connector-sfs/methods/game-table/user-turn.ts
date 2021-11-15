import { RoomHandler } from '../../connector'
import { ACTION_ID } from '../../constants'
import { USER_TURN_REQUEST } from "../sfs-connector-methods"

function getTimerName(this: RoomHandler, response: any) {
  const source = response

  if (source.availableExtraTime) {
    return 'extraTime'
  } else if (source.disconnectExtraTime) {
    return 'disconnectedTime'
  } else {
    return 'turnTime'
  }
}

function getStatusName(this: RoomHandler, response: any) {
  const source = response
  if (source.availableExtraTime) {
    return 'extraTime'
  } else if (source.disconnectExtraTime) {
    return 'disconnectedTime'
  } else {
    return 'none'
  }
}

function getCurrentUserSeatId(this:RoomHandler, response:any) {
  const user = this.userList.find(_user => _user.userName === response.whoseTurn)
  return user.seatId

}

function getTurnInfo(this: RoomHandler, response: any) {
  const source = response

  if (source.userTurnOptions) {
    const result = {
      callAmount: null,
      fold: false,
      check: false,
      raise: {},
      timestamp: null,
    }

    const actionList = source.userTurnOptions
    result.callAmount = this.parseFloat(actionList[ACTION_ID['Call']])
    result.fold = !!actionList[ACTION_ID["Fold"]]
    result.check = !!actionList[ACTION_ID["Check"]]

    if (actionList[ACTION_ID["Raise"]]) {
      const raiseAmount = actionList[ACTION_ID['Raise']]
      result.raise = { min: this.parseInt(raiseAmount[0]), max: this.parseInt(raiseAmount[1]) }
    } else {
      result.raise = null
    }
    result.timestamp = response.timestamp
    return result
  }

  return null
}

function getSpinnerInfo(this: RoomHandler, response: any) {
  const source = response
  const result = {
    spinnerInfo: {
      timerName: null,
      timerTime: null,
      turnSeatId: null,
      availableExtraTime: null,
    },
    gameHandId: null,
    timestamp: 0,
  }
  const seatId = getCurrentUserSeatId.call(this, response)

  result.spinnerInfo.timerName = getTimerName.call(this, source)
  result.spinnerInfo.timerTime = this.parseInt(source.turnTime)
  result.spinnerInfo.turnSeatId = this.parseInt(seatId) // To be changed
  result.spinnerInfo.availableExtraTime = this.parseInt(source.availableExtraTime)

  result.gameHandId = this.parseInt(source.handId)
  result.timestamp = source.timestamp

  return result
}

function getUserStatusInfo(this: RoomHandler, response: any) {
  const source = response
  const result = {
    seatId: null,
    status: 'none',
    timestamp: 0,
  }
  const seatId = getCurrentUserSeatId.call(this, response)

  result.seatId = this.parseInt(seatId) // to be changed
  result.status = getStatusName.call(this, response)
  result.timestamp = source.timestamp

  return result
}

async function processUserTurn(this: RoomHandler, response: any) {
  const source = response
  const hideState = { timestamp: null }

  // Exception: This is the exception where we have a condition to limit number of TimeRemainResponse from the server.

  const gameState: any = {}
  const gameSpinner = getSpinnerInfo.call(this, response)
  const userStatus = getUserStatusInfo.call(this, response)
  const seatId = getCurrentUserSeatId.call(this, response)

  const isCurrentUserTurn = this.parseBool(source.userTurnOptions)
  const userTurnOptions = isCurrentUserTurn ? getTurnInfo.call(this, response) : null

  gameSpinner.availableExtraTime = isCurrentUserTurn && gameSpinner.spinnerInfo.timerName === 'extraTime'

  if (this.parseBool(source.userTurnOptions)) {
    gameState.turnSeatId = this.parseInt(seatId)
    gameState.timestamp = null

    // Data event
    this.fireDataEvent('table-user-turn-remaining-time', gameState)

      // Show/Hide user actions
      if (userTurnOptions) {
        userTurnOptions.userStatus = userStatus.status
        this.fireAnimationEvent('table-player-action-show', userTurnOptions)
        this.fireAnimationEvent('table-player-tab-timer-show', hideState)
      } else {
        this.fireAnimationEvent('table-player-tab-timer-hide', hideState)
        this.fireAnimationEvent('table-player-action-hide', hideState)
        this.fireAnimationEvent('table-zoom-game-advance-action-hide', hideState)
      }
  }

  // Animation events
  this.fireAnimationEvent('table-spinner-timing-show', gameSpinner)

  if (userStatus.status !== 'none') {
    this.fireAnimationEvent('table-player-status', userStatus)
  }
}

export default {
  responseHandlers: [{
    triggerAction: USER_TURN_REQUEST,
    processMethod: processUserTurn
  }]
}
