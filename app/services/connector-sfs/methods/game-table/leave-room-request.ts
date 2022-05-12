import * as SFS2X from 'sfs2x-api'

import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

export default async function leaveRoomRequest(this:SfsConnector, roomName) {
  try {
    this.sfs.addEventListener(SFS2X.SFSEvent.USER_EXIT_ROOM, this.onUserExitRoom, this)
    const roomObject = this.sfs.getRoomByName(roomName)
    this.sfs.send(new SFS2X.LeaveRoomRequest(roomObject))
  } catch (err) {
    Logger.error(err)
  }
}
