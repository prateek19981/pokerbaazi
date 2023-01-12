import { TableConnector } from '@services'

function getSplitPotsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePots: [], gamePotsRit: [], timestamp: 0 }

  Object.values(source.potBetOrderRit || { }).forEach(pot => pot && result.gamePotsRit.push(this.parseFloat(pot)))
  Object.values(source.potBetOrder || { }).forEach(pot => pot && result.gamePots.push(this.parseFloat(pot)))

  result.timestamp = source.timestamp

  return result
}

function getUsersBalanceInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const userInfo = { betChipsInfo: [], timestamp: 0 }

  if (Object.keys(source.extraAmount).length) {

    for (const seatId in source.extraAmount) {
      if (source.extraAmount[seatId] > 0) {
        userInfo.betChipsInfo.push({ seatId: this.parseInt(seatId), balance: this.parseFloat(source.extraAmount[seatId]) })
      }
    }

  }

  userInfo.timestamp = source.timestamp

  return userInfo
}

function processCollectChips(this: TableConnector, response: any) {
  const source = response.classObj
  const totalPot: any = { }
  const collectChips: any = { }
  const ritMessage: any = { }

  const gamePots = getSplitPotsInfo.call(this, response)
  const usersBalance = getUsersBalanceInfo.call(this, response)

  totalPot.gameTotalPotAmount = this.parseFloat(source.potAmount)
  totalPot.gameHandId = this.parseInt(source.playGroupId)
  totalPot.isHandFinished = false

  totalPot.timestamp = source.timestamp

  ritMessage.runItTwice = this.parseBool(source.runItTwice)
  ritMessage.timestamp = source.timestamp

  collectChips.timestamp = source.timestamp

  // Data event
  this.gameState.setState(totalPot)

  // Animation events
  this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots)
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)

  if (ritMessage.runItTwice) {
    this.fireAnimationEvent('table-rit-show', ritMessage)
  }

  if (usersBalance.betChipsInfo.length) {
    this.fireAnimationEvent('table-player-update-balance', usersBalance)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'ChipsCollectResponse',
    processMethod: processCollectChips
  }]
}
