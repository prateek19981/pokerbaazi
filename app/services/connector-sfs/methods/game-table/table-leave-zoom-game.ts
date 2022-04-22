import { ZOOM_LEAVE_GAME_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function leaveZoomGameRequest(this:RoomHandler) {
  this.sendExtensionRequest(ZOOM_LEAVE_GAME_REQUEST, null, this.room)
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
