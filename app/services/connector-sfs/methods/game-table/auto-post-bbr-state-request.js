import * as SFS2X from 'sfs2x-api'
import { AUTO_POST_BB_REQUEST } from '../sfs-connector-methods'

async function autoPostBBRStateRequest(isAutoPostBB, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      isAutoPostBB: isAutoPostBB,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(AUTO_POST_BB_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processAutoPostBB(params) {

}

export default {
  triggerMethod: autoPostBBRStateRequest,
  processMethod: processAutoPostBB
}
