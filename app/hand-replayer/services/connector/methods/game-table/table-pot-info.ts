import { Connector } from '../../connector'
import { POT_INFO_REQUEST } from '../connector-methods'

function getSplitPotsInfo(this: Connector, params: any) {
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
async function processPotInfo(this: Connector, params: any, animate: boolean) {
  const totalPot: any = {}
  const collectChips: any = {}
  const gamePots = getSplitPotsInfo.call(this, params)
  const advanceAction: any = {}

  totalPot.gameTotalPotAmount = this.parseFloat(params.totalPotAmount)
  totalPot.gameHandId = this.parseInt(this.gameHandId)

  totalPot.timestamp = params.timestamp
  collectChips.timestamp = params.timestamp
  advanceAction.timestamp = params.timestamp

  // Data event
  this.gameState.setState(totalPot)

  // Animation events
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot, animate)
  if (params.isRoundEnd) {
    this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots, animate)
    this.fireAnimationEvent('table-move-chips-collect-chips', collectChips, animate)
  }

  if(params.splashDetails && params.splashDetails.isSplashDrop) {
    this.fireAnimationEvent('table-splash-the-pot-show', params.splashDetails, false)
  }

  // hide players turn indicator
  this.fireAnimationEvent('table-player-hide-turn', {}, false)
}

const potInfo = {
  responseHandlers: [
    {
      triggerAction: POT_INFO_REQUEST,
      processMethod: processPotInfo,
    },
  ],
}

export default potInfo
