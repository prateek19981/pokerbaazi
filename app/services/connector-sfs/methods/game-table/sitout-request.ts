import * as SFS2X from 'sfs2x-api'
import { SITOUT_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function sitOutRequest(this:SfsConnector, doSitOut, sitOutType, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      doSitOut: doSitOut,
      sitOutType: sitOutType,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(SITOUT_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processSitOut(this:SfsConnector, params) {

}

export default {
  requestMethod: sitOutRequest,
  responseHandler: [{
    triggerAction: SITOUT_REQUEST,
    processMethod: processSitOut
  }]
}
