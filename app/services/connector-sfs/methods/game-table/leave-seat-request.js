import * as SFS2X from 'sfs2x-api'
import { LEAVE_SEAT_REQUEST } from '../sfs-connector-methods'

export default async function leaveSeatRequest(room) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(LEAVE_SEAT_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}
