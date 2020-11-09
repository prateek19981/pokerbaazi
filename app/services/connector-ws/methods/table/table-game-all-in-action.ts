import * as util from '../../utils'
import { TableConnector } from '@services'

function processUserAllInAction(this: TableConnector, response) {
  this.fireEvent('table-auto-pot-info', util.getPotInfo.call(this, response))
  this.fireEvent('table-auto-last-user-turn-details', util.getUserActionDetails.call(this, response))
  this.fireEvent('table-auto-stop-spinner', null)
  this.fireEvent('table-auto-bet-chips', util.getBetChips.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction
  }]
}
