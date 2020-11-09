import * as util from '../../utils'
import { TableConnector } from '@services'

function getUserTurnDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.currentTurnSeatId = this.parseInt(response.tableIndex)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function getAdvanceActionDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0, userAdvanceTurnOptions: {} }

  if (response && response.playing) {
    if (!this.parseBool(response.showList)) return { userAdvanceTurnOptions: {} }
    const seatId = this.parseInt(response.tableIndex)
    const call = this.parseBool(response.showList.call)
    const fold = this.parseBool(response.showList.fold)
    const roundMaxBet = this.parseFloat(response.roundMaxBet)
    const advancedBetDetails = this.parseFloat(response.showList.advancedBetDetails[this.parseString(response.loggedInUserId)])
    data.userAdvanceTurnOptions = { roundMaxBet, call, fold, advancedBetDetails, seatId }
    data.isPlaying = this.parseBool(response.playing)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processTimeRemainDetails(this: TableConnector, response) {
  this.fireEvent('table-auto-show-spinner', util.getRemainingTimeUserTurn.call(this, response))
  this.fireEvent('table-auto-user-turn-details', getUserTurnDetails.call(this, response))
  this.fireEvent('table-auto-advance-player-action', getAdvanceActionDetails.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    processMethod: processTimeRemainDetails
  }]
}
