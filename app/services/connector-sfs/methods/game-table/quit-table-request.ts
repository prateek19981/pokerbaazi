import * as SFS2X from 'sfs2x-api'
import { QUIT_TABLE_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function quitTableRequest(this:RoomHandler, room) {
  try {
    this.sfs.send(new SFS2X.ExtensionRequest(QUIT_TABLE_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: quitTableRequest
}
