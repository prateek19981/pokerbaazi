import * as util from './utils'
import { TableConnector } from '@services'

function processUserAllInAction(this: TableConnector, response) {
  this.emit('auto-pot-info', util.getPotInfo.call(this, response))
  this.emit('auto-last-user-turn-details', util.getUserActionDetails.call(this, response))
  this.emit('auto-stop-spinner', null)
  this.emit('auto-bet-chips', util.getBetChips.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction
  }]
}
