import * as SFS2X from 'sfs2x-api'

import { SfsConnector } from '../../connector'
import { Logger } from '../../../logger'

export default async function joinRoomRequest(this:SfsConnector, roomName) {
  try {
    Logger.log(`Join Room Request for ${roomName}`)
    this.onRoomJoinError = this.onRoomJoinError.bind(this, roomName)
    this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined, this)
    this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError, this)
    // IMPORTANT - Third param in JoinRoomRequest is roomIdToLeave and must always be -1
    // If we don't pass -1, by default it will leave the last joined room which causes issue during our gameplay
    // For more info - http://docs2x.smartfoxserver.com/api-docs/jsdoc/client/JoinRoomRequest.html
    const roomObject = this.sfs.getRoomByName(roomName)
    if (roomObject?.containsUser(this.sfs.mySelf) && roomName.includes('Lobby_ZOOM_')) {
      // Don't do anything user will be able to join another table for this lobby
      // this.sendExtensionRequest(ZOOM_GO_TO_MY_TABLE, null, roomObject))
    } else {
      this.sfs.send(new SFS2X.JoinRoomRequest(roomName, null, -1, true))
    }
  } catch (err) {
    Logger.error(err)
  }
}
