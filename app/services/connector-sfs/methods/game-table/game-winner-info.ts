import { RoomHandler } from '../../connector'
import { WINNER_INFO_REQUEST } from '../sfs-connector-methods'

async function processWinnerInfo(this:RoomHandler, response: any) {
  const gameState: any = { }
  const collectChips: any = { }
  const stopSpinner: any = { }
  const hideState: any = { }

  // const winnerInfo = getWinnerInfo.call(this, response)
  // const muckInfo = getMuckInfo.call(this, response)

  // gameState.currentBetAmount = 0
  // gameState.timestamp = null
  //
  // hideState.gameHandId = this.parseInt(this.gameHandId)
  // hideState.timestamp = null
  //
  // collectChips.timestamp = response.timestamp
  // stopSpinner.timestamp = response.timestamp
  //
  // // Data event
  // this.fireDataEvent('table-winner-state-update', gameState)
  //
  // // Animation events
  // this.fireAnimationEvent('table-player-action-hide', hideState)
  // this.fireAnimationEvent('table-player-advance-action-hide', hideState)
  //
  // this.fireAnimationEvent('table-spinner-timing-hide', collectChips)
  // this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
  //
  // this.fireAnimationEvent('table-deal-cards-open-cards', winnerInfo)
  // this.fireAnimationEvent('table-player-balance', winnerInfo)
  // this.fireAnimationEvent('table-move-chips-win-chips', winnerInfo)
  // this.fireAnimationEvent('table-winner-show', winnerInfo)
  //
  // muckInfo.forEach(muckData => {
  //   this.fireAnimationEvent('table-player-status', muckData)
  // })
  //
  // this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

}

export default {
  responseHandlers: [{
    triggerAction: WINNER_INFO_REQUEST,
    processMethod: processWinnerInfo
  }]
}
