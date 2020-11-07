import * as util from './utils'
import { TableConnector } from '@services'

function processUserAllInAction(this: TableConnector, response) {
  this.emit('potInfo', util.getPotInfo.call(this, response))
  this.emit('lastUserTurnDetails', util.getUserActionDetails.call(this, response))
  this.emit('stopSpinner', response)
  this.emit('betChips', util.getBetChips.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction,
  }]
}
