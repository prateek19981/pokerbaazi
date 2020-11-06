import * as util from './utils'
import { TableConnector } from '../../connector'

function processUserAllInAction(this: TableConnector, response) {
  this.emit('potInfo', util.getPotInfo)
  this.emit('lastUserTurnDetails', util.getUserActionDetails)
  this.emit('stopSpinner', response)
  this.emit('betChips', util.getBetChips)
}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction,
  }]
}
