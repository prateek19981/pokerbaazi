import { TAKE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function takeSeatRequest(this:RoomHandler, seatId, buyinAmount, room) {
  const params = { seatId, buyinAmount }
  this.sendExtensionRequest(TAKE_SEAT_REQUEST, params, room)
}

async function processTakeSeat(this:RoomHandler, params) {

}

export default {
  requestMethod: takeSeatRequest,
  responseHandlers: [{
    triggerAction: TAKE_SEAT_REQUEST,
    processMethod: processTakeSeat
  }]
}
