import * as SFS2X from 'sfs2x-api'
import { USERS_PROFIT_LOSS_REQUEST } from '../sfs-connector-methods'

async function userProfitLossRequest(room) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(USERS_PROFIT_LOSS_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

async function processUserProfitLoss(params) {

}

export default {
  triggerMethod: userProfitLossRequest,
  processMethod: processUserProfitLoss
}
