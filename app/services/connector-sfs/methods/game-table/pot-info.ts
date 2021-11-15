import { RoomHandler } from '../../connector'
import { POT_INFO_REQUEST } from '../sfs-connector-methods'
import { TableConnector } from '@services'

function getSplitPotsInfo(this: RoomHandler, params: any) {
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
async function processPotInfo(this:RoomHandler, params) {
  const totalPot: any = { }
  const collectChips: any = { }
  const ritMessage: any = { }

  const gamePots = getSplitPotsInfo.call(this, params)
  // const usersBalance = getUsersBalanceInfo.call(this, params)

  totalPot.gameTotalPotAmount = this.parseFloat(params.totalPotAmount)
  // totalPot.gameHandId = this.parseInt(source.playGroupId)

  totalPot.timestamp = params.timestamp

  ritMessage.runItTwice = this.parseBool(this.roomProperties.isRit)
  ritMessage.timestamp = params.timestamp

  collectChips.timestamp = params.timestamp

  // Data event
  this.fireDataEvent('table-update-pot', totalPot)

  // Animation events
  this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots)
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
}

export default {
  responseHandlers: [{
    triggerAction: POT_INFO_REQUEST,
    processMethod: processPotInfo
  }]
}
