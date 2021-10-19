import * as SFS2X from 'sfs2x-api'
import { SITOUT_REQUEST } from '../sfs-connector-methods'

async function sitOutRequest(doSitOut, sitOutType, room) {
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

async function processSitOut(params) {

}

export default {
  triggerMethod: sitOutRequest,
  processMethod: processSitOut
}
