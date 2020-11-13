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

  result.seatId = this.parseString(source.tableIndex)
  result.totalValue = this.parseFloat(source.totalTimerValue)
  result.time = this.parseString(source.timeCounter)
  result.timerName = getTimerName.call(this, response)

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

  const source = response.classObj
  const result: any = {
    gameState: {},
    animationState: {},
    uiState: {},
    timestamp: 0
  }

  const gameSpinner = getSpinnerInfo.call(this, response)
  const userTurnOptions = getTurnInfo.call(this, response)
  const userAdvanceTurnOptions = getAdvanceTurnInfo.call(this, response)
  const turnSeatId = this.parseInt(source.tableIndex)

  // Game state

  result.gameState.turnSeatId = turnSeatId

  // UI state

  result.uiState.userTurnOptions = userTurnOptions
  result.uiState.userAdvanceTurnOptions = userAdvanceTurnOptions

  // Animation state

  result.animationState.gameSpinner = gameSpinner

  result.timestamp = this.parseInt(source.timestamp)

  // FIXME: Discuss how and from where to limit 'table-auto-user-turn-details'.

  this.fireEvent('table-auto-user-turn-details', result)

}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    processMethod: processTimeRemainDetails
  }]
}
