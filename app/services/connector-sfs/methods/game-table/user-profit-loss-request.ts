import * as SFS2X from 'sfs2x-api'
import { USERS_PROFIT_LOSS_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function userProfitLossRequest(this:SfsConnector, room) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(USERS_PROFIT_LOSS_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

async function processUserProfitLoss(this:SfsConnector, params) {

}

export default {
  requestMethod: userProfitLossRequest,
  responseHandler: [{
    triggerAction: USERS_PROFIT_LOSS_REQUEST,
    processMethod: processUserProfitLoss
  }]
}
