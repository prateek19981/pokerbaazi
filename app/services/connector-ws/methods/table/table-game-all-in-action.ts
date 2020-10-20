import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

export default {
  triggerAction: 'UserButtonActionResponse:AllIn',
  responseHandlers: [
    {
      processMethod: util.getTotalPotInfo,
      mobxEventName: 'totalPotInfo',
    },
    {
      processMethod: util.getUserActionDetails,
      mobxEventName: 'lastUserTurnDetails',
    },
    {
      processMethod: null,
      mobxEventName: 'stopSpinner',
    },
    {
      processMethod: util.getBetChips,
      mobxEventName: 'betChips',
    },
  ],
}
