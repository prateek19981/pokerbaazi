import * as SFS2X from 'sfs2x-api'

import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

export default async function leaveRoomRequest(this:SfsConnector, roomName) {
  try {
    Logger.log(`LeaveRoomRequest for room - ${roomName}`)
    this.sfs.addEventListener(SFS2X.SFSEvent.USER_EXIT_ROOM, this.onUserExitRoom, this)
    const roomObject = this.sfs.getRoomByName(roomName)
    // This check is to make sure that LeaveRoomRequest will be going for current table (on exit)
    // If roomObject is null or "" which can happen in case of table expiration
    // then LeaveRoomRequest will get executed for last joined room which causes issue like table-stuck
    if (roomObject) {
      this.sfs.send(new SFS2X.LeaveRoomRequest(roomObject))
    }
  } catch (err) {
    Logger.error(err)
  }
}
