import { ZOOM_LOBBY_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function leaveLobby(this: RoomHandler, uniquePlayerId, roomName:string) {
  const roomObject = this.sfs.getRoomByName(roomName)
  this.sendExtensionRequest(ZOOM_LOBBY_EVENT.LEAVE_GAME, { uniquePlayerID: uniquePlayerId }, roomObject)
}

export default {
  requestMethod: leaveLobby,
}
