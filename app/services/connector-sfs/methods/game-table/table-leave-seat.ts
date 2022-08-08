import { LEAVE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function leaveSeatRequest(this:RoomHandler) {
  this.sendExtensionRequest(LEAVE_SEAT_REQUEST, null, this.room)
}

async function processLeaveSeat(this:RoomHandler, response) {

}

export default {
  requestMethod: leaveSeatRequest,
  responseHandlers: [{
    triggerAction: LEAVE_SEAT_REQUEST,
    processMethod: processLeaveSeat
  }]
}
