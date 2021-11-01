import * as SFS2X from 'sfs2x-api'
import { TOPUP_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function topUpRequest(this:SfsConnector, topupAmount, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      topupAmount: topupAmount,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(TOPUP_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processTopUp(this:SfsConnector, params) {

}

export default {
  requestMethod: topUpRequest,
  responseHandlers: [{
    triggerAction: TOPUP_REQUEST,
    processMethod: processTopUp
  }]
}
