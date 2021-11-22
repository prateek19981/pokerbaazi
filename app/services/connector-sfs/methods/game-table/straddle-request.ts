import * as SFS2X from 'sfs2x-api'
import { STRADDLE_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function straddleRequest(this:RoomHandler, isStraddle, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      isStraddle: isStraddle,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(STRADDLE_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: straddleRequest
}
