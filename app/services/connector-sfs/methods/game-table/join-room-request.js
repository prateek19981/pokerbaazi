import * as SFS2X from 'sfs2x-api'

export default async function joinRoomRequest(roomName) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined, this)
    this.sfs[this.sfs["currentServerAddress"]].addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError, this)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.JoinRoomRequest(roomName))
  } catch (err) {
    console.error(err)
  }
}
