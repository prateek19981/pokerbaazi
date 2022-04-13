import * as SFS2X from 'sfs2x-api'
import { SfsConnector } from '../../connector'
import { ZOOM_GO_TO_MY_TABLE } from '../sfs-connector-methods'
import { Logger } from '../../../logger'

export default async function joinRoomRequest(this:SfsConnector, roomName) {
  try {
    Logger.addLog(`Join Room Request for ${roomName}`)
    this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined, this)
    this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError, this)
    // IMPORTANT - Third param in JoinRoomRequest is roomIdToLeave and must always be -1
    // If we don't pass -1, by default it will leave the last joined room which causes issue during our gameplay
    // For more info - http://docs2x.smartfoxserver.com/api-docs/jsdoc/client/JoinRoomRequest.html
    const roomObject = this.sfs.getRoomByName(roomName)
    if (roomObject?.containsUser(this.sfs.mySelf) && roomName.includes('Lobby_ZOOM_')) {
      // Don't do anything user will be able to join another table for this lobby

      this.sfs.send(new SFS2X.ExtensionRequest(ZOOM_GO_TO_MY_TABLE, null, roomObject))
      // Case - user want to join again if user have exited the table using 'Exit Table' option
      // above command is for getting user already joined table on which user is playing
      // this functionality is not required as of now
      // 6 April 2022 - Join Similar functionality is disabled, so enabling joining of existing room again
    } else {
      this.sfs.send(new SFS2X.JoinRoomRequest(roomName, null, -1, true))
    }
  } catch (err) {
    console.error(err)
  }
}
