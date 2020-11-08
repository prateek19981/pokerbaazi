import * as util from './utils'
import { TableConnector } from '@services'

function processUserAllInAction(this: TableConnector, response) {
  this.fireEvent('auto-pot-info', util.getPotInfo.call(this, response))
  this.fireEvent('auto-last-user-turn-details', util.getUserActionDetails.call(this, response))
  this.fireEvent('auto-stop-spinner', null)
  this.fireEvent('auto-bet-chips', util.getBetChips.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction
  }]
}
