import { TableConnector } from '@services'

function getPotInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    totalPotAmount: 0,
    gamePots: []
  }

  result.totalPotAmount = this.parseFloat(source.potAmount)

  Object.values(source.potBetOrder || { }).forEach(pot => result.gamePots.push(this.parseInt(pot)))
  Object.values(source.potBetOrderRit || { }).forEach(pot => result.gamePots.push(this.parseInt(pot)))

  return result
}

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

 
function processUserAllInAction(this: TableConnector, response: any) {

  const gameState = {
    gamePots: null,
    timestamp: 0
  }

  const gamePots = getPotInfo.call(this, response)
  const betChips = getBetChipsInfo.call(this, response)
  const userStatus = getUserStatusInfo.call(this, response)

  const stopSpinner = { timestamp: 0 }

  gameState.gamePots = gamePots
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

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction
  }]
}
