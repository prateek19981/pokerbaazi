import { TableConnector } from '@services'

function getSplitPotsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePots: [], timestamp: 0 }

  // const isRITPot = this.parseBool(source.runItTwice)

  const pots = [...Object.values(source.potBetOrderRit || { }), ...Object.values(source.potBetOrder || { })]

  pots.forEach(pot => result.gamePots.push(this.parseFloat(pot)))

  // if (isRITPot) {
  //   Object.values(source.potBetOrderRit || { }).forEach(pot => result.gamePots.push(this.parseFloat(pot)))
  // } else {
  // }

  // result.isRITPot = isRITPot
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

  const gamePots = getSplitPotsInfo.call(this, response)
  const usersBalance = getUsersBalanceInfo.call(this, response)

  totalPot.gameTotalPotAmount = this.parseFloat(source.potAmount)
  totalPot.timestamp = source.timestamp

  collectChips.timestamp = source.timestamp

  // Data event
  this.fireDataEvent('table-update-pot', totalPot)

  // Animation events
  this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots)
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)

  if (usersBalance.betChipsInfo.length) {
    this.fireAnimationEvent('table-player-badge-balance', usersBalance)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'ChipsCollectResponse',
    processMethod: processCollectChips
  }]
}
