import * as util from './utils'
import { TableConnector } from '@services'

function getUserTurnDetails(this: TableConnector, response) {
  if (!response) return null

  return { currentTurnSeatId: this.parseInt(response.tableIndex) }
}

function getAdvanceActionDetails(this: TableConnector, response) {
  if (response.playing) {

    const { showList, roundMaxBet, tableIndex: seatId, playing } = response || {}
    if (!showList) return { userAdvanceTurnOptions: {} }

    const { call, fold, advancedBetDetails } = showList
    return {
      userAdvanceTurnOptions: { roundMaxBet, call, fold, advancedBetDetails, seatId: seatId },
      isPlaying: playing
    }
  }
  return null
}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    mobxEventName: 'showSpinner',
    processMethod: util.getRemainingTimeUserTurn,
  }, {
    triggerAction: 'TimeRemainResponse',
    mobxEventName: 'userTurnDetails',
    processMethod: getUserTurnDetails,
  }, {
    triggerAction: 'TimeRemainResponse',
    mobxEventName: 'advancePlayerAction',
    processMethod: getAdvanceActionDetails,
  }]
}
