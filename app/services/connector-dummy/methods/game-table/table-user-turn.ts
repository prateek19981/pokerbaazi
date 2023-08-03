import { DummyRoomHandler } from '../../connector'
import { ACTION_ID } from '../../constants'
import { USER_TURN_REQUEST } from '../dummy-connector-methods'
import { Logger } from '@baazi-games/rn-services-logger'

function getTimerName(this: DummyRoomHandler, response: any) {
  if (response.timerName === 'extraTimer') {
    return 'extraTime'
  } else if (response.timerName === 'disconnectionTimer') {
    return 'disconnectedTime'
  } else {
    return 'turnTime'
  }
}

function getStatusName(this: DummyRoomHandler, response: any) {
  if (response.timerName === 'extraTimer') {
    return 'extraTime'
  } else if (response.timerName === 'disconnectionTimer') {
    return 'disconnectedTime'
  } else {
    return 'none'
  }
}

function getCurrentUserSeatId(this: DummyRoomHandler, response: any) {
  const user = this.userList.find((_user) => _user.username === response.whoseTurn)
  return user?.seatId ?? -1
}

function getTurnInfo(this: DummyRoomHandler, response: any) {
  if (response.userTurnOptions) {
    const result = {
      callAmount: null,
      fold: false,
      check: false,
      raise: {},
      timestamp: null,
      allIn: null,
      actionButton: null
    }

    // TODO: just for testing purpose, passed hardcoded value
    // response.userTurnOptions['6'] = null

    const actionList = response.userTurnOptions
    result.callAmount = this.parseFloat(actionList[ACTION_ID['Call']])
    result.fold = actionList[ACTION_ID['Fold']] === null
    result.check = actionList[ACTION_ID['Check']] === null
    result.allIn = actionList[ACTION_ID['AllIn']] === null
    result.actionButton = actionList.actionButton

    if (actionList[ACTION_ID['Raise']]) {
      const raiseAmount = actionList[ACTION_ID['Raise']]
      let min, max
      if (raiseAmount.length === 1) {
        min = raiseAmount[0]
        max = raiseAmount[0]
      } else {
        min = raiseAmount[0]
        max = raiseAmount[1]
      }
      result.raise = { min: this.parseInt(min), max: this.parseInt(max), roundMaxBet: this.parseFloat(response.roundMaxBet), totalPotAmount: this.parseFloat(response.totalPot) }
    } else {
      result.raise = null
    }
    result.timestamp = response.timestamp
    return result
  }

  return null
}

function getSpinnerInfo(this: DummyRoomHandler, response: any) {
  const result = {
    spinnerInfo: {
      timerName: null,
      timerTime: null,
      turnSeatId: null,
      availableExtraTime: null,
      flipUser: true
    },
    gameHandId: null,
    timestamp: 0,
  }
  const seatId = getCurrentUserSeatId.call(this, response)

  result.spinnerInfo.timerName = getTimerName.call(this, response)
  result.spinnerInfo.timerTime = this.parseInt(response.turnTime[response.tutorialLanguage || 'english'])
  result.spinnerInfo.turnSeatId = this.parseInt(seatId)
  result.spinnerInfo.availableExtraTime = this.parseInt(response.availableExtraTime)

  result.gameHandId = this.parseInt(response.handId)
  result.timestamp = response.timestamp

  return result
}

function getUserStatusInfo(this: DummyRoomHandler, response: any) {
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

async function processUserTurn(this: DummyRoomHandler, response: any) {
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

    gameState.turnSeatId = this.parseInt(seatId)
    gameState.timestamp = null
    // Data event
    this.gameState.setState(gameState)

    // Show/Hide user actions
    if (userTurnOptions) {
      userTurnOptions.userStatus = userStatus.status
      this.fireAnimationEvent('table-player-advance-action-hide', hideState)
      this.fireAnimationEvent('table-player-tutorial-action-show', userTurnOptions)
      this.fireAnimationEvent('table-player-tab-timer-show', hideState)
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

export default {
  responseHandlers: [
    {
      triggerAction: USER_TURN_REQUEST,
      processMethod: processUserTurn,
    },
  ],
}
