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
      raise: { }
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
      turnSeatId: null
    },
    timestamp: 0
  }

  // if (this.parseInt(source.totalTimerValue) !== this.parseInt(source.timeCounter)) {
  //   result.timestamp = source.timestamp
  //   return result
  // }

  result.spinnerInfo.timerName = getTimerName.call(this, response)
  result.spinnerInfo.timerTime = this.parseInt(source.timeCounter)
  result.spinnerInfo.turnSeatId = this.parseInt(source.tableIndex)

  result.timestamp = source.timestamp

  return result
}

function getAdvanceTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.playing && source.showList) {
    const seatId = this.parseInt(source.tableIndex)
    const roundMaxBet = this.parseFloat(source.roundMaxBet)
    const advanceBet = this.parseFloat(source.showList.advancedBetDetails[this.parseString(source.loggedInUserId)])

    return { roundMaxBet, advanceBet, seatId }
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
    turnInfo: {
      seatId: null,
      status: 'none'
    },
    timestamp: 0
  }

  result.turnInfo.seatId = this.parseInt(source.tableIndex)
  result.turnInfo.status = getStatusName.call(this, response)
  result.timestamp = source.timestamp

  return result
}

function processTimeRemainDetails(this: TableConnector, response: any) {

  const source = response.classObj

  // Exception: This is the exception where we have a condititon to limit number of responses from the server.
  if (this.parseInt(source.totalTimerValue) === this.parseInt(source.timeCounter)) {
    const gameState: any = { }
    const isCurrentUserTurn = this.parseInt(source.userId) === this.parseInt(source.loggedInUserId)

    const gameSpinner = getSpinnerInfo.call(this, response)
    const userStatus = getUserStatusInfo.call(this, response)

    if (userStatus.turnInfo.status === 'none' && this.parseBool(source.playing)) {
      gameState.userTurnOptions = isCurrentUserTurn ? getTurnInfo.call(this, response) : null
      gameState.userAdvanceTurnOptions = !isCurrentUserTurn ? getAdvanceTurnInfo.call(this, response) : null
      gameState.turnSeatId = this.parseInt(source.tableIndex)
      gameState.timestamp = source.timestamp

      this.fireDataEvent('table-user-turn-remaining-time', gameState)
    }

    // Animation events

    this.fireAnimationEvent('table-spinner-timing-show', gameSpinner)
    if (userStatus.turnInfo.status !== 'none') {
      this.fireAnimationEvent('table-player-image-status', userStatus.turnInfo)
      this.fireAnimationEvent('table-player-badge-status', userStatus.turnInfo)
    }
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    processMethod: processTimeRemainDetails
  }]
}
