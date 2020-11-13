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
    const actionList = response.showList
    result.callAmount = this.parseFloat(source.callAmount)
    result.fold = this.parseBool(actionList.fold)
    result.check = this.parseBool(actionList.check)

    if (this.parseBool(actionList.raised)) {
      result.raised = { min: this.parseInt(actionList.scrollMinVal), max: this.parseInt(actionList.scrollMaxVal) }
    } else {
      result.raised = null
    }
  }

  return result
}

function getSpinnerInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  if (this.parseInt(source.totalTimerValue) !== this.parseInt(source.timeCounter)) {
    return result
  }

  result.timerName = getTimerName.call(this, response)
  result.timerTime = this.parseInt(source.timeCounter)
  result.turnSeatId = this.parseInt(source.tableIndex)

  return result
}

function getAdvanceTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.playing && source.showList) {
    const seatId = this.parseInt(source.tableIndex)
    const call = this.parseBool(source.showList.call)
    const fold = this.parseBool(source.showList.fold)
    const roundMaxBet = this.parseFloat(source.roundMaxBet)
    const advanceBet = this.parseFloat(source.showList.advancedBetDetails[this.parseString(source.loggedInUserId)])

    return { roundMaxBet, call, fold, advanceBet, seatId }
  }

  return { }
}

function processTimeRemainDetails(this: TableConnector, response: any) {

  const result: any = {
    gameState: {},
    uiState: {},
    timestamp: 0
  }

  const gameSpinner = getSpinnerInfo.call(this, response)
  const userTurnOptions = getTurnInfo.call(this, response)
  const userAdvanceTurnOptions = getAdvanceTurnInfo.call(this, response)
  const turnSeatId = this.parseInt(response.classObj.tableIndex)

  // Game state

  result.gameState.turnSeatId = turnSeatId

  // UI state

  result.uiState.userTurnOptions = userTurnOptions
  result.uiState.userAdvanceTurnOptions = userAdvanceTurnOptions

  result.timestamp = response.classObj.timestamp

  // FIXME: Discuss how and from where to limit 'table-auto-user-turn-details'.

  this.fireEvent('table-auto-user-turn-details', result)

  // Animation event

  this.fireEvent('table-game-spinner', gameSpinner)

}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    processMethod: processTimeRemainDetails
  }]
}
