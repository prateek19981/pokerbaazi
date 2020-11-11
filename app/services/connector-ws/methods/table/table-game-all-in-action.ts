import * as util from '../../utils'
import { TableConnector } from '@services'

function processUserAllInAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.potInfo = util.getPotInfo.call(this, response)
    data.userAction = util.getUserActionDetails.call(this, response)
    data.betChipsDetails = util.getBetChips.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent('table-auto-all-in-action', data)

  // this.fireEvent('table-auto-pot-info', util.getPotInfo.call(this, response))
  // this.fireEvent('table-auto-last-user-turn-details', util.getUserActionDetails.call(this, response))
  // this.fireEvent('table-auto-stop-spinner', null)
  // this.fireEvent('table-auto-bet-chips', util.getBetChips.call(this, response))

}

export default {
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:AllIn',
    processMethod: processUserAllInAction
  }]
}
