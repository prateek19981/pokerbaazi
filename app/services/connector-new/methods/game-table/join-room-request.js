import * as SFS2X from 'sfs2x-api'

export default async function joinRoomRequest(roomName) {
  try {
    this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined, this)
    this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError, this)
    this.sfs.send(new SFS2X.JoinRoomRequest(roomName))
  } catch (err) {
    console.log('error', err)
  }
}
