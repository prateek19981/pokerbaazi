import { TableConnector } from '../../connector'

function getUserActionInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.turnSeatId = this.parseInt(source.tableIndex)
  result.turnAction = this.parseString(source.actionPerformed).toLowerCase()
  result.timestamp = source.timestamp

  return result
}

function getBetChipsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.turnSeatId = this.parseInt(source.tableIndex)
  result.betAmount = this.parseFloat(source.betAmount)
  result.balance = this.parseInt(source.tempBetBalance)
  result.timestamp = source.timestamp

  return result
}

function processUserRaiseAction(this: TableConnector, response: any) {

  const gameState: any = { timestamp: 0 }

  const userAction = getUserActionInfo.call(this, response)
  const betChips = getBetChipsInfo.call(this, response)
  const gameTotalPotAmount = this.parseFloat(response.classObj.potAmount)

  gameState.gameTotalPotAmount = gameTotalPotAmount
  gameState.timestamp = response.classObj.timestamp

  this.fireEvent('table-game-pot', gameState)

  // Animation events
  // Here we stop spinner animation

  this.fireEvent('table-user-action', userAction)
  this.fireEvent('table-bet-chips', betChips)

}

function processAutoUserRaiseAction(this: TableConnector, response: any) {

  const gameState: any = { timestamp: 0 }

  const userAction = getUserActionInfo.call(this, response)
  const betChips = getBetChipsInfo.call(this, response)
  const gameTotalPotAmount = this.parseFloat(response.classObj.potAmount)

  gameState.gameTotalPotAmount = gameTotalPotAmount
  gameState.timestamp = response.classObj.timestamp

  this.fireEvent('table-auto-game-pot', gameState)

  // Animation events
  // Here we stop spinner animation

  this.fireEvent('table-user-action', userAction)
  this.fireEvent('table-bet-chips', betChips)

}

async function gameRaiseAction(this: TableConnector, betAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RaiseRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      betAmount: betAmount,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'UserButtonActionResponse:Raise',
      processMethod: processUserRaiseAction
    }]
  )
}

export default {
  requestMethod: gameRaiseAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Raise',
    processMethod: processAutoUserRaiseAction
  }]
}
