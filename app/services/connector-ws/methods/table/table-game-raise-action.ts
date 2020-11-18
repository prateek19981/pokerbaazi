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

function getTotalPotInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gameTotalPotAmount: 0, timestamp: 0 }

  result.gameTotalPotAmount = this.parseFloat(source.potAmount)
  result.timestamp = source.timestamp

  return result
}

function processUserRaiseAction(this: TableConnector, response: any) {
  const stopSpinner = { timestamp: 0 }

  const betChips = getBetChipsInfo.call(this, response)
  const userStatus = getUserStatusInfo.call(this, response)
  const totalPot = getTotalPotInfo.call(this, response)

  stopSpinner.timestamp = response.classObj.timestamp

  // Animation events

  this.fireEvent('table-user-status', userStatus)
  this.fireEvent('table-bet-chips', betChips)
  this.fireEvent('table-stop-spinner', stopSpinner)
  this.fireEvent('table-total-pot', totalPot)
}

async function gameRaiseAction(this: TableConnector, betAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this.emitAsync(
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
    processMethod: processUserRaiseAction
  }]
}
