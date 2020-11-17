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

function getUserStatusInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = this.parseString(source.actionPerformed).toLowerCase()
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

  const gameState: any = { }

  const gamePots = getPotInfo.call(this, response)
  const userStatus = getUserStatusInfo.call(this, response)
  const betChips = getBetChipsInfo.call(this, response)

  gameState.gamePots = gamePots
  gameState.timestamp = response.classObj.timestamp

  // this.fireEvent('table-game-pot', gameState)

  // Animation events
  // Here we stop spinner animation

  this.fireEvent('table-user-status', userStatus)
  this.fireEvent('table-bet-chips', betChips)

}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction
  }]
}
