import * as SFS2X from 'sfs2x-api'
import { TABLE_QUIT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function quitTable(this:RoomHandler) {
  try {
    const roomObject = this.sfs.getRoomByName(this.room._name)
    this.sfs.send(new SFS2X.ExtensionRequest(TABLE_QUIT_REQUEST, null, roomObject))
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: quitTable,
}
