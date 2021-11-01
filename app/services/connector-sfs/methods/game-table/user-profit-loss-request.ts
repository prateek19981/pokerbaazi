import * as SFS2X from 'sfs2x-api'
import { USERS_PROFIT_LOSS_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function userProfitLossRequest(this:RoomHandler, room) {
  try {
    this.sfs.send(new SFS2X.ExtensionRequest(USERS_PROFIT_LOSS_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

async function processUserProfitLoss(this:RoomHandler, params) {

}

export default {
  requestMethod: userProfitLossRequest,
  responseHandlers: [{
    triggerAction: USERS_PROFIT_LOSS_REQUEST,
    processMethod: processUserProfitLoss
  }]
}
