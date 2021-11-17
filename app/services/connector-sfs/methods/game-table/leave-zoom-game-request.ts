import * as SFS2X from 'sfs2x-api'
import { ZOOM_LEAVE_GAME_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function leaveZoomGameRequest(this:RoomHandler) {
  try {
    const roomObject = this.sfs.getRoomByName(this.room._name)
    this.sfs.send(new SFS2X.ExtensionRequest(ZOOM_LEAVE_GAME_REQUEST, null, roomObject))
  } catch (err) {
    console.error(err)
  }
}

function processLeaveZoomGame(this:RoomHandler, response) {

}

export default {
  requestMethod: leaveZoomGameRequest,
  responseHandlers: [{
    triggerAction: ZOOM_LEAVE_GAME_REQUEST,
    processMethod: processLeaveZoomGame
  }]
}
