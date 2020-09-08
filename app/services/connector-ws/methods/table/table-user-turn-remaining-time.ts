import * as util from '../../utils/util-functions'

const userTurnResponseHandler = response => {
  if (!response) return {}

  return {
    currentTurnSeatId: response.tableIndex,
    timerCounter: response.timeCounter,
  }
}

export default {
  triggerAction: 'TimeRemainResponse',
  responseHandlers: [
    {
      processMethod: util.timeRemainResponseHandler,
      mobxEventName: 'showSpinner',
    },
    {
      processMethod: userTurnResponseHandler,
      mobxEventName: 'userTurnDetails',
    },
  ],
}
