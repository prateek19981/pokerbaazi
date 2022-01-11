import * as SFS2X from 'sfs2x-api'
import { SfsConnector } from '../../connector'
import { ZOOM_GO_TO_MY_TABLE } from '../sfs-connector-methods'

export default async function joinRoomRequest(this:SfsConnector, roomName) {
  try {
    this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined, this)
    this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError, this)
    // IMPORTANT - Third param in JoinRoomRequest is roomIdToLeave and must always be -1
    // If we don't pass -1, by default it will left the last joined room which causes issue during our gameplay
    // For more info - http://docs2x.smartfoxserver.com/api-docs/jsdoc/client/JoinRoomRequest.html
    const roomObject = this.sfs.getRoomByName(roomName)
    console.log(roomName)
    if (roomObject.containsUser(this.sfs.mySelf) && roomName.includes('Lobby_ZOOM_')) {
      console.log('working')
      this.sfs.send(new SFS2X.ExtensionRequest(ZOOM_GO_TO_MY_TABLE, null, roomObject))
    } else {
      this.sfs.send(new SFS2X.JoinRoomRequest(roomName, null, -1))
    }
  } catch (err) {
    console.error(err)
  }
}
