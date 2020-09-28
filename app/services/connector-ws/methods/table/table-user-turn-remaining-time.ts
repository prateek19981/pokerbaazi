import * as util from '../../utils/util-functions'

const getUserTurnDetails = response => {
  if (!response) return {}

  return {
    currentTurnSeatId: response.tableIndex,
    // TODO: Check usuages
    // timerCounter: response.timeCounter,
  }
}

export default {
  triggerAction: 'TimeRemainResponse',
  responseHandlers: [
    {
      processMethod: util.getRemainingTime,
      mobxEventName: 'showSpinner',
    },
    {
      processMethod: getUserTurnDetails,
      mobxEventName: 'userTurnDetails',
    },
    {
      processMethod: util.getAdvanceActionDetails,
      mobxEventName: 'advancePlayerAction',
    },
  ],
}
