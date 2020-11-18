import { TableConnector } from '@services'

function getTimerName(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.extraTime) {
    return 'ExtraTime'
  } else if (source.disconnectExtraTime) {
    return 'DisconnectedTime'
  } else {
    return 'TurnTime'
  }
}

function getTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    callAmount: null,
    fold: false,
    check: false,
    raise: { }
  }

  if (source.playing && source.showList) {
    const actionList = source.showList
    result.callAmount = this.parseFloat(source.callAmount)
    result.fold = this.parseBool(actionList.fold)
    result.check = this.parseBool(actionList.check)

    if (this.parseBool(actionList.raised)) {
      result.raise = { min: this.parseInt(actionList.scrollMinVal), max: this.parseInt(actionList.scrollMaxVal) }
    } else {
      result.raise = null
    }
  }

  return result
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

  if (this.parseInt(source.totalTimerValue) !== this.parseInt(source.timeCounter)) {
    result.timestamp = source.timestamp
    return result
  }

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
    const callAmount = this.parseBool(source.showList.call)
    const fold = this.parseBool(source.showList.fold)
    const roundMaxBet = this.parseFloat(source.roundMaxBet)
    const advanceBet = this.parseFloat(source.showList.advancedBetDetails[this.parseString(source.loggedInUserId)])

    return { roundMaxBet, callAmount, fold, advanceBet, seatId }
  }

  return { }
}

function getStatusName(this: TableConnector, response: any) {
  const source = response.classObj
  if (source.extraTime) {
    return 'extraTime'
  } else if (source.disconnectExtraTime) {
    return 'disconnected'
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

  // Exception: This is the exception where we have a condititon to limit number of responses from the server.
  const source = response.classObj

  if (this.parseInt(source.totalTimerValue) === this.parseInt(source.timeCounter)) {
    const gameState: any = { }
    const uiState: any = { }

    const gameSpinner = getSpinnerInfo.call(this, response)
    const userTurnOptions = getTurnInfo.call(this, response)
    const userAdvanceTurnOptions = getAdvanceTurnInfo.call(this, response)
    const turnSeatId = this.parseInt(source.tableIndex)
    const userStatus = getUserStatusInfo.call(this, response)

    // Game state

    gameState.turnSeatId = turnSeatId
    gameState.timestamp = source.timestamp

    // UI state

    uiState.userTurnOptions = userTurnOptions
    uiState.userAdvanceTurnOptions = userAdvanceTurnOptions
    uiState.timestamp = source.timestamp

    // FIXME: Discuss how and from where to limit 'table-user-turn-details'.

    this.fireEvent('table-game-state', gameState)
    this.fireEvent('table-ui-state', uiState)

    // Animation event

    this.fireEvent('table-spinner', gameSpinner)
    userStatus.status !== 'none' && this.fireEvent('table-user-status', userStatus)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    processMethod: processTimeRemainDetails
  }]
}
