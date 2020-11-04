import * as util from './utils'
import { RegularTableConnector } from '../../connector'

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    mobxEventName: 'potInfo',
    processMethod: util.getPotInfo,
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
  }]
}
