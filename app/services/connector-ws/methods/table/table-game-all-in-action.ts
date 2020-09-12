import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

function betChips(res) {
  if (!res) return {}
  return {
    seatId: res.tableIndex,
    betAmount: res.betAmount,
  }
}

export default {
  triggerAction: 'UserButtonActionResponse:AllIn',
  responseHandlers: [
    {
      processMethod: util.actionTotalPotResponseHandler,
      mobxEventName: 'totalPotInfo',
    },
    {
      processMethod: util.actionSeatResponseHandler,
      mobxEventName: 'lastUserTurnDetails',
    },
    {
      processMethod: util.actionAdvanceResponseHandler,
      mobxEventName: 'advancePlayerAction',
    },
    {
      processMethod: null,
      mobxEventName: 'stopSpinner',
    },
    {
      processMethod: betChips,
      mobxEventName: 'betChips',
    },
  ],
}
