import { TableConnector } from '@services'

function getPotInfo(this: TableConnector, response: any) {
  const data = {
    totalPotAmount: 0,
    potAmountList: [],
  }

  if (response) {
    data.totalPotAmount = this.parseFloat(response.potAmount)
    Object.values(response.potBetOrder || {}).forEach(pot => data.potAmountList.push(this.parseInt(pot)))
    Object.values(response.potBetOrderRit || {}).forEach(pot => data.potAmountList.push(this.parseInt(pot)))
  }

  return data
}

function getUserActionDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const data = {
    seatId: -1,
    lastUserTurnAction: '',
    balance: 0,
    betAmount: 0,
    userName: '',
  }

  data.seatId = this.parseInt(source.tableIndex)
  data.lastUserTurnAction = this.parseString(source.actionPerformed.toLowerCase())
  data.balance = this.parseInt(source.tempBetBalance)
  data.betAmount = this.parseFloat(source.betAmount)
  data.userName = this.parseString(source.userName)

  return data
}

function getBetChips(this: TableConnector, response: any) {
  const data: any = {}
  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.betAmount = this.parseFloat(response.betAmount)
    data.balance = this.parseFloat(response.tempBetBalance)
  }

  return data
}

function processUserAllInAction(this: TableConnector, response: any) {
  const source = response.classObj
  const data: any = { timestamp: 0 }

  data.potInfo = getPotInfo.call(this, response)
  data.userAction = getUserActionDetails.call(this, response)
  data.betChipsDetails = getBetChips.call(this, response)
  data.timestamp = this.parseInt(response.timestamp)

  // this.fireEvent('table-auto-all-in-action', data)

  // this.fireEvent('table-auto-pot-info', util.getPotInfo.call(this, response))
  // this.fireEvent('table-auto-last-user-turn-details', util.getUserActionDetails.call(this, response))
  // this.fireEvent('table-auto-stop-spinner', null)
  // this.fireEvent('table-auto-bet-chips', util.getBetChips.call(this, response))

}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction
  }]
}
