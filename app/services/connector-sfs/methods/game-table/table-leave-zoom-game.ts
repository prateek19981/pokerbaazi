import { ZOOM_GAME_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function leaveZoomGameRequest(this:RoomHandler) {
  this.sendExtensionRequest(ZOOM_GAME_EVENT.LEAVE_GAME, null, this.room)
}

function processLeaveZoomGame(this:RoomHandler, response) {

}

export default {
  requestMethod: leaveZoomGameRequest,
  responseHandlers: [{
    triggerAction: ZOOM_GAME_EVENT.LEAVE_GAME,
    processMethod: processLeaveZoomGame
  }]
}
