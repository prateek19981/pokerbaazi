import * as SFS2X from 'sfs2x-api'
import { ZOOM_JOIN_GAME } from '../sfs-connector-methods'

export default async function joinZoomGameRequest(buyinAmount, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      buyInAmount: buyinAmount,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(ZOOM_JOIN_GAME, data, room))
  } catch (err) {
    console.error(err)
  }
}
