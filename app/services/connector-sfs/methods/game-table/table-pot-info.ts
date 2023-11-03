import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'

function getSplitPotsInfo(this: RoomHandler, params: any) {
  const result = { gamePots: [], gamePotsRit: [], timestamp: 0 }

  if (params.potAmountList) {
    result.gamePots = params.potAmountList
  }

  if (params.potAmountListRit) {
    // result.gamePotsRit = params.potAmountListRit
    result.gamePots.forEach((pot, index) => {
      result.gamePots[index] = pot * 2
    })
  }

  result.timestamp = params.timestamp

  return result
}

function getRITInfo(this:RoomHandler, params) {
  const result = { runItTwice: false, timestamp: null }
  result.runItTwice = !!params.potAmountListRit?.length
  result.timestamp = params.timestamp
  return result
}

async function processPotInfo(this:RoomHandler, params) {
  const totalPot: any = { }
  const collectChips: any = { }
  const ritMessage: any = getRITInfo.call(this, params)
  const gamePots = getSplitPotsInfo.call(this, params)
  const advanceAction: any = {}

  totalPot.gameTotalPotAmount = this.parseFloat(params.totalPotAmount)
  totalPot.gameHandId = this.parseInt(params.gameHandId)
  totalPot.isHandFinished = false

  totalPot.timestamp = params.timestamp

  collectChips.timestamp = params.timestamp

  advanceAction.timestamp = params.timestamp

  // Data event
  this.gameState.setState(totalPot)

  // Animation events
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
  if (params.isRoundEnd) {
    this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots)
    this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
    // this.fireAnimationEvent('table-player-advance-action-hide', advanceAction)
  }

  // show RIT message
  if (ritMessage.runItTwice) {
    this.fireAnimationEvent('table-rit-show', ritMessage)
  }
}

export default {
  responseHandlers: [{
    triggerAction: TABLE_EVENT.POT_INFO,
    processMethod: processPotInfo
  }]
}
