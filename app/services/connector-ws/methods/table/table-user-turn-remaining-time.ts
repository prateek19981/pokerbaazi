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
  const result: any = { }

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
  const result: any = { spinnerInfo: { }, timestamp: 0 }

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
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = getStatusName.call(this, response)
  result.timestamp = source.timestamp

  return result
}

function processTimeRemainDetails(this: TableConnector, response: any) {

  const gameState: any = { }
  const uiState: any = { }

  const gameSpinner = getSpinnerInfo.call(this, response)
  const userTurnOptions = getTurnInfo.call(this, response)
  const userAdvanceTurnOptions = getAdvanceTurnInfo.call(this, response)
  const turnSeatId = this.parseInt(response.classObj.tableIndex)
  const userStatus = getUserStatusInfo.call(this, response)

  // Game state

  gameState.turnSeatId = turnSeatId
  gameState.timestamp = response.classObj.timestamp

  // UI state

  uiState.userTurnOptions = userTurnOptions
  uiState.userAdvanceTurnOptions = userAdvanceTurnOptions
  uiState.timestamp = response.classObj.timestamp

  // FIXME: Discuss how and from where to limit 'table-auto-user-turn-details'.

  // this.fireEvent('table-auto-user-turn-details', gameState)

  this.fireEvent('table-game-state', uiState)
  this.fireEvent('table-ui-state', uiState)

  // Animation event

  this.fireEvent('table-spinner', gameSpinner)
  userStatus.status !== 'none' && this.fireEvent('table-user-status', userStatus)

}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    processMethod: processTimeRemainDetails
  }]
}
