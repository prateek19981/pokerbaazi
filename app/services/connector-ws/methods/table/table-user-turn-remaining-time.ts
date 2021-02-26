import { TableConnector } from '@services'

function getTimerName(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.extraTime) {
    return 'extraTime'
  } else if (source.disconnectExtraTime) {
    return 'disconnectedTime'
  } else {
    return 'turnTime'
  }
}

function getTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.playing && source.showList) {
    const result = {
      callAmount: null,
      fold: false,
      check: false,
      raise: { },
      timestamp: null
    }

    const actionList = source.showList
    result.callAmount = this.parseFloat(source.callAmount)
    result.fold = this.parseBool(actionList.fold)
    result.check = this.parseBool(actionList.check)

    if (this.parseBool(actionList.raised)) {
      result.raise = { min: this.parseInt(actionList.scrollMinVal), max: this.parseInt(actionList.scrollMaxVal) }
    } else {
      result.raise = null
    }

    return result
  }

  return null
}

function getSpinnerInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    spinnerInfo: {
      timerName: null,
      timerTime: null,
      turnSeatId: null,
      availableExtraTime: null
    },
    timestamp: 0
  }

  result.spinnerInfo.timerName = getTimerName.call(this, response)
  result.spinnerInfo.timerTime = this.parseInt(source.timeCounter)
  result.spinnerInfo.turnSeatId = this.parseInt(source.tableIndex)
  result.spinnerInfo.availableExtraTime = this.parseInt(source.availableExtraTime)

  result.timestamp = source.timestamp

  return result
}

function getAdvanceTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.playing && source.showList) {
    const seatId = this.parseInt(source.tableIndex)
    const roundMaxBet = this.parseFloat(source.roundMaxBet)
    const advanceBet = this.parseFloat(source.showList.advancedBetDetails[this.parseString(source.loggedInUserId)])
    const timestamp = null

    return { roundMaxBet, advanceBet, seatId, timestamp }
  }

  return null
}

function getStatusName(this: TableConnector, response: any) {
  const source = response.classObj
  if (source.extraTime) {
    return 'extraTime'
  } else if (source.disconnectExtraTime) {
    return 'disconnectedTime'
  } else {
    return 'none'
  }
}

function getUserStatusInfo(this: TableConnector, response: any, gameSpinner) {
  const source = response.classObj
  const result = {
    seatId: null,
    status: 'none',
    timestamp: 0
  }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = getStatusName.call(this, response)
  result.timestamp = source.timestamp

  return result
}

function getFoldedStatus(this: TableConnector, response: any) {
  const source = response.classObj
  if (source.details) {

    const details = source.details
    for (const user in details) {
      if (this.parseInt(details[user].userId) === this.parseInt(source.loggedInUserId)) {
        return details[user].isFolded === 'true'
      }
    }
  }

  return false

}

function processTimeRemainDetails(this: TableConnector, response: any) {

  const source = response.classObj
  const hideState = { timestamp: null }

  // Exception: This is the exception where we have a condition to limit number of TimeRemainResponse from the server.

  if (this.parseInt(source.totalTimerValue) === this.parseInt(source.timeCounter)) {
    const gameState: any = { }
    const isCurrentUserTurn = this.parseInt(source.userId) === this.parseInt(source.loggedInUserId)
    const isFolded = getFoldedStatus.call(this, response)
    const showAdvanceActions = !isCurrentUserTurn && this.parseBool(source.playing) && this.parseBool(source.playerInGame) && !isFolded
    const gameSpinner = getSpinnerInfo.call(this, response)
    const userStatus = getUserStatusInfo.call(this, response)
    const userTurnOptions = isCurrentUserTurn ? getTurnInfo.call(this, response) : null
    const userAdvanceTurnOptions = showAdvanceActions ? getAdvanceTurnInfo.call(this, response) : null
    if (userStatus.status === 'none' && this.parseBool(source.playing)) {
      gameState.turnSeatId = this.parseInt(source.tableIndex)
      gameState.timestamp = null

      // Data event
      this.fireDataEvent('table-user-turn-remaining-time', gameState)
      console.log(1, isCurrentUserTurn, gameSpinner)
      if (isCurrentUserTurn) {
        console.log(2, gameSpinner)
        this.fireAnimationEvent('table-player-extra-timer-show', gameSpinner)
      }

      // Animation events
      // Show/Hide user actions
      if (userTurnOptions) {
        this.fireAnimationEvent('table-player-action-show', userTurnOptions)
        this.fireAnimationEvent('table-player-tab-indicator-show', hideState)
      } else {
        this.fireAnimationEvent('table-player-action-hide', hideState)
        this.fireAnimationEvent('table-player-tab-indicator-hide', hideState)
      }
    }

    // Animation events
    this.fireAnimationEvent('table-spinner-timing-show', { ...gameSpinner, isCurrentUserTurn })

    if (userStatus.status !== 'none') {
      this.fireAnimationEvent('table-player-image-status', userStatus)
      this.fireAnimationEvent('table-player-badge-status', userStatus)
    }

    // Show/Hide advance actions
    if (userAdvanceTurnOptions) {
      this.fireAnimationEvent('table-player-advance-action-show', userAdvanceTurnOptions)
    } else {
      this.fireAnimationEvent('table-player-advance-action-hide', hideState)
    }

  }
}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    processMethod: processTimeRemainDetails
  }]
}
