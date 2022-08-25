import { DummyRoomHandler } from '../../connector'
import { POT_INFO_REQUEST } from '../dummy-connector-methods'

function getSplitPotsInfo(this: DummyRoomHandler, params: any) {
  const result = { gamePots: [], gamePotsRit: [], timestamp: 0 }

  if (params.potAmountList) {
    result.gamePots = params.potAmountList
  }

  if (params.potAmountListRit) {
    result.gamePotsRit = params.potAmountListRit
  }

  result.timestamp = params.timestamp

  return result
}
async function processPotInfo(this:DummyRoomHandler, params) {
  const totalPot: any = { }
  const collectChips: any = { }
  // const ritMessage: any = { }
  const gamePots = getSplitPotsInfo.call(this, params)
  const advanceAction: any = {}

  // const usersBalance = getUsersBalanceInfo.call(this, params)

  totalPot.gameTotalPotAmount = this.parseFloat(params.totalPotAmount)
  totalPot.gameHandId = this.parseInt(this.gameHandId)

  totalPot.timestamp = params.timestamp

  // ritMessage.runItTwice = this.parseBool(this.roomProperties.isRit)
  // ritMessage.timestamp = params.timestamp

  collectChips.timestamp = params.timestamp

  advanceAction.timestamp = params.timestamp

  // Data event
  this.gameState.setState(totalPot)

  // Animation events
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
  if (params.isRoundEnd) {
    this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots)
    this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
    this.fireAnimationEvent('table-player-advance-action-hide', advanceAction)
  }

  // show RIT message
  // if (ritMessage.runItTwice) {
  //   this.fireAnimationEvent('table-rit-show', ritMessage)
  // }
}

export default {
  responseHandlers: [{
    triggerAction: POT_INFO_REQUEST,
    processMethod: processPotInfo
  }]
}
