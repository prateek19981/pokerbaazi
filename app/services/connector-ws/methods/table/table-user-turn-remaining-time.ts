import { TableConnector } from '@services'
import { Logger } from '@baazi-games/rn-services-logger'
import { FLOP_STATE } from '@constants'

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

function getTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj
  Logger.info('getTurnInfo timer', source)

  if (source.playing && source.showList) {
    const result = {
      callAmount: null,
      fold: false,
      check: false,
      allIn: null,
      raiseMax: 0,
      raiseMin: 0,
      roundMaxBet: 0,
      totalPotAmount: 0,
      isPotOpen: false,
      gameBigBlind: 0,
      currentBetAmount: 0,
      timestamp: null,
      userBalance: 0
    }

    const actionList = source.showList
    result.callAmount = this.parseFloat(source.callAmount)
    result.fold = this.parseBool(actionList.fold)
    result.check = this.parseBool(actionList.check)

    if (this.parseBool(actionList.raised)) {
      result.raiseMin = this.parseFloat(actionList.scrollMinVal)
      result.raiseMax = this.parseFloat(actionList.scrollMaxVal)
    }
    result.roundMaxBet = source.roundMaxBet
    result.totalPotAmount = source.totalPotAmount
    result.gameBigBlind = this.parseFloat(source.bigBlind) || this.gameState.gameBigBlind
    result.currentBetAmount = this.parseFloat(source.currentBetAmount ?? (result.roundMaxBet - result.callAmount))
    result.isPotOpen = !!result.callAmount || this.parseBool(source.preFlopState) || this.gameState.flopState === FLOP_STATE.PRE_FLOP
    result.userBalance = this.gameState.currentUser?.stake || 0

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
      availableExtraTime: null,
      flipUser: true
    },
    gameHandId: null,
    timestamp: 0
  }

  result.spinnerInfo.timerName = getTimerName.call(this, response)
  result.spinnerInfo.timerTime = this.parseInt(source.timeCounter)
  result.spinnerInfo.turnSeatId = this.parseInt(source.tableIndex)
  result.spinnerInfo.availableExtraTime = this.parseInt(source.availableExtraTime)
  result.spinnerInfo.flipUser = this.parseInt(source.timeCounter) === this.parseInt(source.totalTimerValue)

  result.gameHandId = this.parseInt(source.playGroupId)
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

function getUserStatusInfo(this: TableConnector, response: any) {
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
    const isFolded = getFoldedStatus.call(this, response)
    const gameSpinner = getSpinnerInfo.call(this, response)
    const userStatus = getUserStatusInfo.call(this, response)

    const isCurrentUserTurn = this.parseInt(source.userId) === this.parseInt(source.loggedInUserId)
    const isUserPartOfHand = this.parseBool(source.playing) && this.parseBool(source.playerInGame) && !isFolded

    const userTurnOptions = (isUserPartOfHand && isCurrentUserTurn) ? getTurnInfo.call(this, response) : null
    const userAdvanceTurnOptions = (isUserPartOfHand && !isCurrentUserTurn) ? getAdvanceTurnInfo.call(this, response) : null

    gameSpinner.isExtraTimer = isCurrentUserTurn && gameSpinner.spinnerInfo.timerName === 'extraTime'

    if (this.parseBool(source.playing)) {
      gameState.turnSeatId = this.parseInt(source.tableIndex)
      gameState.timestamp = null

      // Data event
      this.gameState.setState(gameState)

      // Animation events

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
