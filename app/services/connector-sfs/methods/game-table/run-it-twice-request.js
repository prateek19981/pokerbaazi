import * as SFS2X from 'sfs2x-api'
import { RIT_REQUEST } from '../sfs-connector-methods'

async function runItTwiceRequest(isRit, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      isRit: isRit,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(RIT_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

export default {
  triggerMethod: runItTwiceRequest
}
