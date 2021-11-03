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
    result.fold = this.hasProperty(actionList, ACTION_ID["Fold"])
    result.check = this.hasProperty(actionList, ACTION_ID["Check"])

    if (this.hasProperty(actionList, ACTION_ID["Raise"])) {
      const raiseAmount = actionList[ACTION_ID['Raise']]
      result.raise = { min: this.parseInt(raiseAmount[0]), max: this.parseInt(raiseAmount[1]) }
    } else {
      result.raise = null
    }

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

  result.spinnerInfo.timerName = getTimerName.call(this, source)
  result.spinnerInfo.timerTime = this.parseInt(source.turnTime)
  result.spinnerInfo.turnSeatId = this.parseInt(source.tableIndex) // To be changed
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

  result.seatId = this.parseInt(source.tableIndex) // to be changed
  result.status = getStatusName.call(this, response)
  result.timestamp = source.timestamp

  return result
}

async function processUserTurn(this: RoomHandler, response: any) {
  const source = response
  const hideState = { timestamp: null }

  // Exception: This is the exception where we have a condition to limit number of TimeRemainResponse from the server.

  if (this.parseInt(source.totalTimerValue) === this.parseInt(source.timeCounter)) {
    const gameState: any = {}
    const gameSpinner = getSpinnerInfo.call(this, response)
    const userStatus = getUserStatusInfo.call(this, response)

    const isCurrentUserTurn = this.parseBool(source.userTurnOptions)
    const userTurnOptions = isCurrentUserTurn ? getTurnInfo.call(this, response) : null
    
    gameSpinner.availableExtraTime = isCurrentUserTurn && gameSpinner.spinnerInfo.timerName === 'extraTime'

    if (this.parseBool(source.userTurnOptions)) {
      gameState.turnSeatId = this.parseInt(source.tableIndex)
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
      }
    }

    // Animation events
    this.fireAnimationEvent('table-spinner-timing-show', gameSpinner)

    if (userStatus.status !== 'none') {
      this.fireAnimationEvent('table-player-status', userStatus)
    } 
  }
}


export default {
  responseHandlers: [{
    triggerAction: USER_TURN_REQUEST,
    processMethod: processUserTurn
  }]
}