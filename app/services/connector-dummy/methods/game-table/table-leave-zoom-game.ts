import { ZOOM_LEAVE_GAME_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'

function processLeaveZoomGame(this:DummyRoomHandler, response) {

}

export default {
  responseHandlers: [{
    triggerAction: ZOOM_LEAVE_GAME_REQUEST,
    processMethod: processLeaveZoomGame
  }]
}
