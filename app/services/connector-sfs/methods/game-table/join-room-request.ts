import * as SFS2X from 'sfs2x-api'
import { SfsConnector } from '../../connector'

export default async function joinRoomRequest(this:SfsConnector, roomName) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined, this)
    this.sfs[this.sfs["currentServerAddress"]].addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError, this)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.JoinRoomRequest(roomName))
  } catch (err) {
    console.error(err)
  }
}
