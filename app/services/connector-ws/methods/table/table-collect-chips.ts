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

function getRitMessage(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { winningHand: null, isRITCardsOpen: true, timestamp: 0 }

  if (this.parseBool(source.runItTwice)) {
    result.winningHand = 'Run it twice'
  }

  result.timestamp = source.timestamp

  return result
}

function processCollectChips(this: TableConnector, response: any) {
  const source = response.classObj
  const totalPot: any = { }
  const collectChips: any = { }

  const gamePots = getSplitPotsInfo.call(this, response)
  const usersBalance = getUsersBalanceInfo.call(this, response)
  const ritMessage = getRitMessage.call(this, response)

  totalPot.gameTotalPotAmount = this.parseFloat(source.potAmount)
  totalPot.timestamp = source.timestamp

  collectChips.timestamp = source.timestamp

  // Data event
  this.fireDataEvent('table-update-pot', totalPot)

  // Animation events
  this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots)
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)

  if (ritMessage.winningHand) {
    this.fireAnimationEvent('table-winning-hand-show', ritMessage)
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
