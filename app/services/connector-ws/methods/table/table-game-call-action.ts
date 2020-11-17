import { TableConnector } from '../../connector'

function getUserStatusInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    turnInfo: {
      seatId: null,
      status: 'none'
    },
    timestamp: 0
  }

  result.turnInfo.seatId = this.parseInt(source.tableIndex)
  result.turnInfo.status = this.parseString(source.actionPerformed).toLowerCase()
  result.timestamp = source.timestamp

  return result
}

function getBetChipsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    betChipsInfo: {
      seatId: null,
      betAmount: 0,
      balance: 0
    },
    timestamp: 0
  }

  result.betChipsInfo.seatId = this.parseInt(source.tableIndex)
  result.betChipsInfo.betAmount = this.parseFloat(source.betAmount)
  result.betChipsInfo.balance = this.parseInt(source.tempBetBalance)
  result.timestamp = source.timestamp

  return result
}

function processUserCallAction(this: TableConnector, response: any) {
  const gameState = {
    gameTotalPotAmount: null,
    timestamp: 0
  }
  const stopSpinner = { timestamp: 0 }

  const userStatus = getUserStatusInfo.call(this, response)
  const betChips = getBetChipsInfo.call(this, response)
  const gameTotalPotAmount = this.parseFloat(response.classObj.potAmount)

  gameState.gameTotalPotAmount = gameTotalPotAmount
  gameState.timestamp = response.classObj.timestamp

  stopSpinner.timestamp = response.classObj.timestamp

  this.fireEvent('table-game-state', gameState)

  // Animation events
  // Here we stop spinner animation

  this.fireEvent('table-user-status', userStatus)
  this.fireEvent('table-bet-chips', betChips)
  this.fireEvent('table-stop-spinner', stopSpinner)
  userStatus.turnInfo.status === 'fold' && this.fireEvent('table-remove-cards', {
    removeCardsInfo: { seatId: userStatus.turnInfo.seatId },
    timestamp: userStatus.timestamp
  })

}

async function gameCallAction(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'CallRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    },
    [{
      triggerAction: 'UserButtonActionResponse:Call',
      processMethod: processUserCallAction
    }]
  )
}

export default {
  requestMethod: gameCallAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Call',
    processMethod: processUserCallAction
  }]
}
