import * as SFS2X from 'sfs2x-api'
import { ZOOM_LEAVE_GAME } from '../sfs-connector-methods'

export default async function leaveZoomGameRequest(room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(ZOOM_LEAVE_GAME, data, room))
  } catch (err) {
    console.error(err)
  }
}
