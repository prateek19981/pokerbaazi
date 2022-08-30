import { TableConnector } from '../../connector'

function getUserStatusInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    seatId: null,
    status: 'none',
    gameHandId: null,
    timestamp: 0
  }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = this.parseString(source.actionPerformed).toLowerCase()
  result.gameHandId = this.parseInt(source.playGroupId)
  result.timestamp = source.timestamp

  return result
}

function getBetChipsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { betChipsInfo: [], timestamp: 0 }

  const seatId = this.parseInt(source.tableIndex)
  const amount = this.parseFloat(source.betAmount)
  const balance = this.parseFloat(source.tempBetBalance)

  result.betChipsInfo.push({ seatId, amount, balance })
  result.timestamp = source.timestamp

  return result
}

function getTotalPotInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gameTotalPotAmount: 0, timestamp: 0 }

  result.gameTotalPotAmount = this.parseFloat(source.potAmount)
  result.timestamp = source.timestamp

  return result
}

function processUserRaiseAction(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const stopSpinner = { timestamp: 0 }

  const betChips = getBetChipsInfo.call(this, response)
  const userStatus = getUserStatusInfo.call(this, response)
  const totalPot = getTotalPotInfo.call(this, response)

  stopSpinner.timestamp = source.timestamp

  // Data events
  this.gameState.updateGameState('table-bet-chips', betChips)
  this.gameState.setState(totalPot)

  // Animation events
  if (this.parseInt(source.userId) === session.USER_ID) {
    this.fireAnimationEvent('table-player-tab-timer-hide', stopSpinner)
  }

  this.fireAnimationEvent('table-player-status', userStatus)
  this.fireAnimationEvent('table-spinner-timing-hide', stopSpinner)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
}

async function gameRaiseAction(this: TableConnector, betAmount: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this.emitAsync(
    'RaiseRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      betAmount: betAmount - this.gameState?.currentBetAmount,
      sessionId: session.SESSION_ID,
    }
  )
}

export default {
  requestMethod: gameRaiseAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Raise',
    processMethod: processUserRaiseAction
  }]
}
