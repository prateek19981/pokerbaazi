import { Connector } from '../../connector'
import { TABLE_RESET } from '../connector-methods'

async function processResetData(this: Connector, params: any, animate: boolean) {

  if (params.resetAll) {
    this.gameState.updateGameState('table-reset', params)
    this.fireAnimationEvent('table-reset', params, animate)
    return
  }

  if (params.openCards) {
    const index = params.openCards?.index ?? 0
    this.fireAnimationEvent('table-reset-open-card', index, false)
  }

  if (params.status) {
    this.fireAnimationEvent('table-reset-status', {}, false)
  }

  if (params.dealCards) {
    this.fireAnimationEvent('table-reset-deal-cards', {}, false)
  }

  if (params.bankChips) {
    this.fireAnimationEvent('table-reset-bank-chips', {}, false)
  }

  if (params.userChips) {
    this.fireAnimationEvent('table-reset-user-chips', {}, false)
  }
  if (params.winner) {
    this.fireAnimationEvent('table-reset-winner', {}, false)
  }

  if (params.player) {
    this.fireAnimationEvent('table-reset-player', {}, false)
  }

  if (params.rit) {
    this.fireAnimationEvent('table-reset-rit', {}, false)
  }

}

const resetTableData = {
  responseHandlers: [
    {
      triggerAction: TABLE_RESET,
      processMethod: processResetData,
    },
  ],
}

export default resetTableData
