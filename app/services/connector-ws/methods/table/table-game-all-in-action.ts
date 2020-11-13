import { TableConnector } from '@services'

function getPotInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    totalPotAmount: 0,
    splitPotAmountList: [],
  }

  result.totalPotAmount = this.parseFloat(source.potAmount)

  Object.values(source.potBetOrder || { }).forEach(pot => result.splitPotAmountList.push(this.parseInt(pot)))
  Object.values(source.potBetOrderRit || { }).forEach(pot => result.splitPotAmountList.push(this.parseInt(pot)))

  return result
}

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

function processUserAllInAction(this: TableConnector, response: any) {

  const gameState: any = { timestamp: 0 }

  const gamePots = getPotInfo.call(this, response)
  const userAction = getUserActionInfo.call(this, response)
  const betChips = getBetChipsInfo.call(this, response)

  gameState.gamePots = gamePots
  gameState.timestamp = response.classObj.timestamp

  // this.fireEvent('table-game-pot', gameState)

  // Animation events
  // Here we stop spinner animation

  this.fireEvent('table-user-action', userAction)
  this.fireEvent('table-bet-chips', betChips)

}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction
  }]
}
