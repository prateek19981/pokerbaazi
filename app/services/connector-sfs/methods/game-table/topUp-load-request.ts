import * as SFS2X from 'sfs2x-api'
import { TOPUP_LOAD_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function topUpLoadRequest(this:SfsConnector, isOverride, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      isOverride: isOverride,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(TOPUP_LOAD_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processTopUpLoad(this:SfsConnector, params) {

}

export default {
  requestMethod: topUpLoadRequest,
  responseHandler: [{
    triggerAction: TOPUP_LOAD_REQUEST,
    processMethod: processTopUpLoad
  }]
}
