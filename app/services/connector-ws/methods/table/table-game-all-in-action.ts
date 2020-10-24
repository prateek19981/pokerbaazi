import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    mobxEventName: 'totalPotInfo',
    processMethod: util.getTotalPotInfo,
  }, {
    triggerAction: 'UserButtonActionResponse:AllIn',
    mobxEventName: 'lastUserTurnDetails',
    processMethod: util.getUserActionDetails,
  }, {
    triggerAction: 'UserButtonActionResponse:AllIn',
    mobxEventName: 'stopSpinner',
    processMethod: null,
  }, {
    triggerAction: 'UserButtonActionResponse:AllIn',
    mobxEventName: 'betChips',
    processMethod: util.getBetChips,
  }],
}
