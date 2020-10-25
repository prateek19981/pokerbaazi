import * as util from '../../utils/util-functions'

const getUserTurnDetails = response => {
  if (!response) return null

  return {
    currentTurnSeatId: response.tableIndex,
  }
}

function getAdvanceActionDetails(response) {
  if (!response.playing) return null

  const { showList, roundMaxBet, tableIndex: seatId, playing } = response || {}
  if (!showList) {
    return {
      userAdvanceTurnOptions: {},
    }
  }
  const { call, fold, advancedBetDetails } = showList
  return {
    userAdvanceTurnOptions: { roundMaxBet, call, fold, advancedBetDetails, seatId },
    isPlaying: playing,
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'TimeRemainResponse',
    mobxEventName: 'showSpinner',
    processMethod: util.getRemainingTime,
  }, {
    triggerAction: 'TimeRemainResponse',
    mobxEventName: 'userTurnDetails',
    processMethod: getUserTurnDetails,
  }, {
    triggerAction: 'TimeRemainResponse',
    mobxEventName: 'advancePlayerAction',
    processMethod: getAdvanceActionDetails,
  }],
}
