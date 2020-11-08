import * as util from './utils'
import { TableConnector } from '@services'

function processUserAllInAction(this: TableConnector, response) {
  this.emit('auto-pot-info', util.getPotInfo)
  this.emit('auto-last-user-turn-details', util.getUserActionDetails)
  this.emit('auto-stop-spinner', null)
  this.emit('auto-bet-chips', util.getBetChips)
}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction
  }]
}
