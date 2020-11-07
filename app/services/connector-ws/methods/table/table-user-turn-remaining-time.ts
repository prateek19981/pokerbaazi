import * as util from './utils'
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
  if (response && response.playing && !response.showList) {
    const { showList, roundMaxBet, tableIndex: seatId, playing } = response || {}
    const { call, fold, advancedBetDetails } = showList
    data.userAdvanceTurnOptions = { roundMaxBet, call, fold, advancedBetDetails, seatId: seatId }
    data.isPlaying = playing
    data.timestamp = this.parseInt(response.timestamp)
  }
  return data
}

function processTimeRemainDetails(this: TableConnector, response) {
  this.emit('showSpinner', util.getRemainingTimeUserTurn.call(this, response))
  this.emit('userTurnDetails', getUserTurnDetails.call(this, response))
  this.emit('advancePlayerAction', getAdvanceActionDetails.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    processMethod: processTimeRemainDetails,
  }]
}
