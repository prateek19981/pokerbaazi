import * as util from './utils'
import { TableConnector } from '@services'

function getUserTurnDetails(this: TableConnector, response) {
  if (response) {
    return { currentTurnSeatId: this.parseInt(response.tableIndex) }
  }

  return {}
}

function getAdvanceActionDetails(this: TableConnector, response) {
  if (response && response.playing) {

    if (!response.showList) return { userAdvanceTurnOptions: {} }

    const seatId = this.parseInt(response.tableIndex)
    const playing = this.parseBool(response.playing)
    const call = this.parseBool(response.showList.call)
    const fold = this.parseBool(response.showList.fold)
    const roundMaxBet = this.parseFloat(response.roundMaxBet)
    const advancedBetDetails = this.parseFloat(response.showList.advancedBetDetails[response.loggedInUserId])

    return {
      userAdvanceTurnOptions: { roundMaxBet, call, fold, seatId, advancedBetDetails },
      isPlaying: playing
    }
  }

  return {}
}

function processTimeRemainDetails(this: TableConnector, response) {
  this.emit('auto-show-spinner', util.getRemainingTimeUserTurn.call(this, response))
  this.emit('auto-user-turn-details', getUserTurnDetails.call(this, response))
  this.emit('auto-advance-player-action', getAdvanceActionDetails.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    processMethod: processTimeRemainDetails
  }]
}
