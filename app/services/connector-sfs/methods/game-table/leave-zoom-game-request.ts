import * as SFS2X from 'sfs2x-api'
import { ZOOM_LEAVE_GAME_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function leaveZoomGameRequest(this:SfsConnector, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(ZOOM_LEAVE_GAME_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

export default {
  triggerMethod: leaveZoomGameRequest
}
