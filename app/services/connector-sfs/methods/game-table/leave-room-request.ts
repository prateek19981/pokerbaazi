import * as SFS2X from 'sfs2x-api'
import { SfsConnector } from '../../connector'

export default async function leaveRoomRequest(this:SfsConnector, roomName) {
  try {
    this.sfs.addEventListener(SFS2X.SFSEvent.USER_EXIT_ROOM, this.onUserExitRoom, this)
    this.sfs.send(new SFS2X.LeaveRoomRequest(roomName))
  } catch (err) {
    console.error(err)
  }
}
